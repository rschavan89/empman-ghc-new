#!/usr/bin/env node

const https = require('https');
const { Readable } = require('stream');

// Configuration
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_API_HOST = 'api.github.com';

if (!GITHUB_TOKEN) {
  console.error('Error: GITHUB_TOKEN environment variable is not set');
  process.exit(1);
}

/**
 * Make a GitHub API request
 */
function githubRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: GITHUB_API_HOST,
      path: path,
      method: method,
      headers: {
        'Authorization': `token ${GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
        'User-Agent': 'MCP-GitHub-Server'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          resolve({
            status: res.statusCode,
            data: result
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            data: data
          });
        }
      });
    });

    req.on('error', reject);

    if (body) {
      req.write(JSON.stringify(body));
    }
    req.end();
  });
}

/**
 * List user repositories
 */
async function listRepositories(user) {
  try {
    const path = user ? `/users/${user}/repos?per_page=100` : `/user/repos?per_page=100`;
    const result = await githubRequest('GET', path);
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Get repository details
 */
async function getRepository(owner, repo) {
  try {
    const path = `/repos/${owner}/${repo}`;
    const result = await githubRequest('GET', path);
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * List pull requests
 */
async function listPullRequests(owner, repo, state = 'open') {
  try {
    const path = `/repos/${owner}/${repo}/pulls?state=${state}&per_page=100`;
    const result = await githubRequest('GET', path);
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Get pull request details
 */
async function getPullRequest(owner, repo, prNumber) {
  try {
    const path = `/repos/${owner}/${repo}/pulls/${prNumber}`;
    const result = await githubRequest('GET', path);
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * List issues
 */
async function listIssues(owner, repo, state = 'open') {
  try {
    const path = `/repos/${owner}/${repo}/issues?state=${state}&per_page=100`;
    const result = await githubRequest('GET', path);
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Get issue details
 */
async function getIssue(owner, repo, issueNumber) {
  try {
    const path = `/repos/${owner}/${repo}/issues/${issueNumber}`;
    const result = await githubRequest('GET', path);
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * List branches
 */
async function listBranches(owner, repo) {
  try {
    const path = `/repos/${owner}/${repo}/branches?per_page=100`;
    const result = await githubRequest('GET', path);
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Get authenticated user info
 */
async function getAuthenticatedUser() {
  try {
    const result = await githubRequest('GET', '/user');
    return {
      success: true,
      data: result.data
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Process MCP stdin messages
 */
async function processMessage(message) {
  try {
    const data = JSON.parse(message);
    
    if (data.jsonrpc !== '2.0') {
      return { error: 'Invalid JSON-RPC version' };
    }

    let result = null;

    switch (data.method) {
      case 'list_repositories':
        result = await listRepositories(data.params?.user);
        break;
      case 'get_repository':
        result = await getRepository(data.params.owner, data.params.repo);
        break;
      case 'list_pull_requests':
        result = await listPullRequests(data.params.owner, data.params.repo, data.params.state);
        break;
      case 'get_pull_request':
        result = await getPullRequest(data.params.owner, data.params.repo, data.params.number);
        break;
      case 'list_issues':
        result = await listIssues(data.params.owner, data.params.repo, data.params.state);
        break;
      case 'get_issue':
        result = await getIssue(data.params.owner, data.params.repo, data.params.number);
        break;
      case 'list_branches':
        result = await listBranches(data.params.owner, data.params.repo);
        break;
      case 'get_authenticated_user':
        result = await getAuthenticatedUser();
        break;
      default:
        return { error: `Unknown method: ${data.method}` };
    }

    return {
      jsonrpc: '2.0',
      id: data.id,
      result: result
    };
  } catch (error) {
    return {
      jsonrpc: '2.0',
      error: {
        code: -32603,
        message: error.message
      }
    };
  }
}

/**
 * Main MCP server loop
 */
async function main() {
  const readline = require('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false
  });

  rl.on('line', async (line) => {
    if (line.trim()) {
      const response = await processMessage(line);
      console.log(JSON.stringify(response));
    }
  });

  rl.on('close', () => {
    process.exit(0);
  });
}

main().catch((error) => {
  console.error('Fatal error:', error);
  process.exit(1);
});
