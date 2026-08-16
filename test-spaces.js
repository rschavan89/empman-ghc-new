const https = require('https');

const CONFLUENCE_EMAIL = process.env.CONFLUENCE_EMAIL || 'your-confluence-email';
const CONFLUENCE_API_TOKEN = process.env.CONFLUENCE_API_TOKEN || 'your-confluence-api-token';

const auth = Buffer.from(`${CONFLUENCE_EMAIL}:${CONFLUENCE_API_TOKEN}`).toString('base64');

const options = {
  hostname: 'epam-team-rc.atlassian.net',
  port: 443,
  path: '/wiki/rest/api/spaces?limit=100',
  method: 'GET',
  headers: {
    'Authorization': `Basic ${auth}`,
    'Content-Type': 'application/json',
    'User-Agent': 'EmployeeManagement/1.0'
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    try {
      const result = JSON.parse(data);
      console.log('Available Spaces:');
      if (result.results) {
        result.results.forEach(space => {
          console.log(`  - ${space.name} (Key: ${space.key})`);
        });
      }
    } catch (e) {
      console.log('Response:', data);
    }
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.end();
