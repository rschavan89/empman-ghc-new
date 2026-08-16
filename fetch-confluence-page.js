const https = require('https');

// Configuration from .vscode/settings.json
const CONFLUENCE_HOST = 'https://epam-team-rc.atlassian.net/wiki';
const CONFLUENCE_EMAIL = process.env.CONFLUENCE_EMAIL || 'your-confluence-email';
const CONFLUENCE_API_TOKEN = process.env.CONFLUENCE_API_TOKEN || 'your-confluence-api-token';
const PAGE_ID = '1871052';

// Create Basic Auth header
const auth = Buffer.from(`${CONFLUENCE_EMAIL}:${CONFLUENCE_API_TOKEN}`).toString('base64');

// Confluence REST API v2 endpoint
const url = `${CONFLUENCE_HOST}/api/v2/pages/${PAGE_ID}?body-format=storage`;

const options = {
  headers: {
    'Authorization': `Basic ${auth}`,
    'Accept': 'application/json'
  }
};

console.log(`Fetching Confluence page ID ${PAGE_ID}...\n`);

https.get(url, options, (res) => {
  let data = '';

  res.on('data', (chunk) => {
    data += chunk;
  });

  res.on('end', () => {
    if (res.statusCode === 200) {
      try {
        const page = JSON.parse(data);
        console.log('=== Page Title ===');
        console.log(page.title);
        console.log('\n=== Page ID ===');
        console.log(page.id);
        console.log('\n=== Page URL ===');
        console.log(page.links?.webui || 'N/A');
        console.log('\n=== Page Status ===');
        console.log(page.status);
        console.log('\n=== Page Body (Storage Format) ===');
        console.log(page.body?.storage?.value || 'No body content');
        console.log('\n=== Full JSON ===');
        console.log(JSON.stringify(page, null, 2));
      } catch (e) {
        console.error('Error parsing response:', e.message);
        console.error('Response:', data);
      }
    } else {
      console.error(`Error: HTTP ${res.statusCode}`);
      console.error('Response:', data);
    }
  });
}).on('error', (err) => {
  console.error('Request error:', err.message);
});
