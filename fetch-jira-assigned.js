const https = require('https');

const JIRA_HOST = 'jiraeu.epam.com';
const JIRA_EMAIL = process.env.JIRA_EMAIL || 'your-jira-email';
const JIRA_API_TOKEN = process.env.JIRA_API_TOKEN || 'your-jira-api-token';

// Create Basic Auth header
const auth = Buffer.from(`${JIRA_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');

// JIRA REST API v2 - Search for issues reported by current user
const path = `/rest/api/2/search?jql=reporter=currentUser()&maxResults=50&fields=key,summary,status,priority,assignee,project`;

const options = {
  hostname: JIRA_HOST,
  path: path,
  method: 'GET',
  headers: {
    'Authorization': `Basic ${auth}`,
    'Accept': 'application/json',
    'Content-Type': 'application/json'
  }
};

console.log(`Fetching JIRA issues reported by ${JIRA_EMAIL}...\n`);

https.request(options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200) {
      try {
        const response = JSON.parse(data);
        console.log(`✓ Found ${response.issues.length} issue(s)\n`);
        
        if (response.issues.length === 0) {
          console.log('No issues assigned to you.');
        } else {
          response.issues.forEach((issue, index) => {
            console.log(`[${index + 1}] ${issue.key}`);
            console.log(`    Summary: ${issue.fields.summary}`);
            console.log(`    Status: ${issue.fields.status?.name || 'N/A'}`);
            console.log(`    Priority: ${issue.fields.priority?.name || 'N/A'}`);
            console.log(`    Project: ${issue.fields.project?.key || 'N/A'}`);
            console.log(`    Assignee: ${issue.fields.assignee?.displayName || 'Unassigned'}`);
            console.log('');
          });
        }
      } catch (e) {
        console.error('Error parsing response:', e.message);
        console.error('Response:', data);
      }
    } else {
      console.error(`HTTP ${res.statusCode}`);
      try {
        const error = JSON.parse(data);
        console.error('Error:', error.errorMessages?.[0] || error);
      } catch {
        console.error('Response:', data);
      }
    }
  });
}).on('error', (err) => {
  console.error('Request error:', err.message);
}).end();
