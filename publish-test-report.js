const https = require('https');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFLUENCE_HOST = 'https://epam-team-rc.atlassian.net/wiki';
const CONFLUENCE_EMAIL = process.env.CONFLUENCE_EMAIL || 'your-confluence-email';
const CONFLUENCE_API_TOKEN = process.env.CONFLUENCE_API_TOKEN || 'your-confluence-api-token';
const SPACE_KEY = 'capghc';
const PAGE_TITLE = 'Employee Management Application GHC Test Report';

// Read the test report markdown
const testReportPath = path.join(__dirname, 'docs', 'test-report.md');
const testReportMarkdown = fs.readFileSync(testReportPath, 'utf8');

// Convert Markdown to Confluence Storage Format (enhanced)
function markdownToConfluence(markdown) {
  let content = markdown;
  
  // Remove front matter if any
  content = content.replace(/^---[\s\S]*?---\n/m, '');
  
  // Convert markdown headings to Confluence format
  content = content.replace(/^#### (.*?)$/gm, '<h4>$1</h4>');
  content = content.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
  content = content.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
  content = content.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
  
  // Convert bold
  content = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  content = content.replace(/__(.*?)__/g, '<strong>$1</strong>');
  
  // Convert italic
  content = content.replace(/\*(.*?)\*/g, '<em>$1</em>');
  content = content.replace(/_(.*?)_/g, '<em>$1</em>');
  
  // Convert tables to simple format
  content = content.replace(/\|.*\|/g, (match) => {
    return '<p>' + match.replace(/\|/g, ' | ') + '</p>';
  });
  
  // Convert code blocks (simplified)
  content = content.replace(/```([^`]+)```/gs, '<pre><code>$1</code></pre>');
  
  // Convert inline code
  content = content.replace(/`([^`]+)`/g, '<code>$1</code>');
  
  // Convert checkmarks and status indicators
  content = content.replace(/✅/g, '✓');
  content = content.replace(/❌/g, '✗');
  
  // Convert horizontal rules
  content = content.replace(/^---$/gm, '<hr/>');
  
  // Handle lists - convert markdown lists to simple format
  content = content.replace(/^\* (.*?)$/gm, '• $1');
  content = content.replace(/^- (.*?)$/gm, '• $1');
  content = content.replace(/^\d+\. (.*?)$/gm, '• $1');
  
  // Convert line breaks
  content = content.replace(/\n\n/g, '</p><p>');
  content = content.replace(/\n/g, '<br/>');
  
  // Wrap in paragraph tags
  content = `<p>${content}</p>`;
  
  return content;
}

// Make HTTPS request to Confluence API
function confluenceRequest(method, urlPath, body = null) {
  return new Promise((resolve, reject) => {
    const auth = Buffer.from(`${CONFLUENCE_EMAIL}:${CONFLUENCE_API_TOKEN}`).toString('base64');
    
    const options = {
      hostname: 'epam-team-rc.atlassian.net',
      port: 443,
      path: `/wiki/api/v2${urlPath}`,
      method: method,
      headers: {
        'Authorization': `Basic ${auth}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'Node.js Confluence Publisher'
      }
    };
    
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: data ? JSON.parse(data) : null
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            headers: res.headers,
            body: data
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

// Get space ID from space key
async function getSpaceId(spaceKey) {
  const response = await confluenceRequest('GET', `/spaces?keys=${spaceKey}&limit=1`);
  if (response.status === 200 && response.body.results && response.body.results.length > 0) {
    return response.body.results[0].id;
  }
  throw new Error(`Space ${spaceKey} not found`);
}

// Check if page exists
async function getPageByTitle(spaceId, title) {
  const response = await confluenceRequest('GET', `/pages?spaceId=${spaceId}&title=${encodeURIComponent(title)}&limit=1`);
  if (response.status === 200 && response.body.results && response.body.results.length > 0) {
    return response.body.results[0];
  }
  return null;
}

// Create or update page
async function createOrUpdatePage(spaceId, title, content) {
  // Check if page exists
  const existingPage = await getPageByTitle(spaceId, title);
  
  if (existingPage) {
    // Update existing page
    console.log(`Updating existing page: ${title} (ID: ${existingPage.id})`);
    
    const updateBody = {
      type: 'page',
      title: title,
      spaceId: spaceId,
      body: {
        storage: {
          value: content,
          representation: 'storage'
        }
      }
    };
    
    const response = await confluenceRequest('PUT', `/pages/${existingPage.id}`, updateBody);
    return response;
  } else {
    // Create new page
    console.log(`Creating new page: ${title}`);
    
    const createBody = {
      type: 'page',
      title: title,
      spaceId: spaceId,
      body: {
        storage: {
          value: content,
          representation: 'storage'
        }
      }
    };
    
    const response = await confluenceRequest('POST', '/pages', createBody);
    return response;
  }
}

// Main function
async function publishTestReport() {
  try {
    console.log('Starting Test Report Publication to Confluence...');
    console.log(`Space: ${SPACE_KEY}`);
    console.log(`Page Title: ${PAGE_TITLE}`);
    console.log('');
    
    // Get space ID
    console.log('Step 1: Fetching space information...');
    const spaceId = await getSpaceId(SPACE_KEY);
    console.log(`✓ Space ID found: ${spaceId}`);
    console.log('');
    
    // Convert markdown to Confluence format
    console.log('Step 2: Converting Markdown to Confluence format...');
    const confluenceContent = markdownToConfluence(testReportMarkdown);
    console.log(`✓ Content converted (${confluenceContent.length} characters)`);
    console.log('');
    
    // Create or update page
    console.log('Step 3: Publishing to Confluence...');
    const result = await createOrUpdatePage(spaceId, PAGE_TITLE, confluenceContent);
    
    if (result.status === 200 || result.status === 201) {
      const pageId = result.body.id;
      const pageUrl = `https://epam-team-rc.atlassian.net/wiki/spaces/${SPACE_KEY}/pages/${pageId}`;
      console.log(`✓ Page published successfully!`);
      console.log(`  Page ID: ${pageId}`);
      console.log(`  URL: ${pageUrl}`);
      console.log('');
      console.log('✅ Test Report Successfully Published to Confluence');
      console.log(`\nView here: ${pageUrl}`);
    } else {
      console.error(`✗ Failed to publish page`);
      console.error(`  Status: ${result.status}`);
      console.error(`  Response: ${JSON.stringify(result.body)}`);
      process.exit(1);
    }
  } catch (error) {
    console.error('❌ Error publishing test report:');
    console.error(error.message);
    process.exit(1);
  }
}

// Run the publisher
publishTestReport();
