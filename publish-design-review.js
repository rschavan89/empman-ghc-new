const https = require('https');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFLUENCE_HOST = 'https://epam-team-rc.atlassian.net/wiki';
const CONFLUENCE_EMAIL = process.env.CONFLUENCE_EMAIL || 'your-confluence-email';
const CONFLUENCE_API_TOKEN = process.env.CONFLUENCE_API_TOKEN || 'your-confluence-api-token';
const SPACE_KEY = 'capghc';
const PAGE_TITLE = 'Employee Management Application GHC Design Review';

// Convert Markdown to Confluence Storage Format (simplified)
function markdownToConfluence(markdown) {
  let content = markdown;
  
  // Convert markdown headings to Confluence format
  content = content.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
  content = content.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
  content = content.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
  
  // Convert bold
  content = content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  content = content.replace(/__(.*?)__/g, '<strong>$1</strong>');
  
  // Convert italic
  content = content.replace(/\*(.*?)\*/g, '<em>$1</em>');
  content = content.replace(/_(.*?)_/g, '<em>$1</em>');
  
  // Convert code blocks (simplified)
  content = content.replace(/```([^`]+)```/gs, '<pre><code>$1</code></pre>');
  
  // Convert inline code
  content = content.replace(/`([^`]+)`/g, '<code>$1</code>');
  
  // Convert line breaks
  content = content.replace(/\n/g, '<br/>');
  
  // Wrap in paragraph tags for final content
  content = `<ac:structured-macro ac:name="panel"><ac:parameter ac:name="title">Design Review Document</ac:parameter><ac:rich-text-body>${content}</ac:rich-text-body></ac:structured-macro>`;
  
  return content;
}

// Make HTTPS request to Confluence API
function confluenceRequest(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const auth = Buffer.from(`${CONFLUENCE_EMAIL}:${CONFLUENCE_API_TOKEN}`).toString('base64');
    
    const options = {
      hostname: 'epam-team-rc.atlassian.net',
      path: `/wiki/api/v2${path}`,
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

// Main function
async function publishDesignReview() {
  try {
    console.log('📋 Publishing Design Review Document to Confluence...\n');
    
    // Read the markdown file
    const designReviewPath = path.join(__dirname, 'docs', 'design-review.md');
    if (!fs.existsSync(designReviewPath)) {
      console.error('❌ Error: docs/design-review.md not found');
      process.exit(1);
    }
    
    const markdownContent = fs.readFileSync(designReviewPath, 'utf-8');
    console.log('✓ Read design-review.md\n');
    
    // Get space ID
    console.log(`🔍 Finding space: ${SPACE_KEY}...`);
    const spaceResponse = await confluenceRequest('GET', `/spaces?keys=${SPACE_KEY}&limit=1`);
    
    if (spaceResponse.status !== 200 || !spaceResponse.data.results || spaceResponse.data.results.length === 0) {
      console.error(`❌ Space '${SPACE_KEY}' not found`);
      process.exit(1);
    }
    
    const spaceId = spaceResponse.data.results[0].id;
    console.log(`✓ Found space: ${SPACE_KEY} (ID: ${spaceId})\n`);
    
    // Check if page already exists
    console.log(`🔍 Checking if page already exists: "${PAGE_TITLE}"...`);
    const searchResponse = await confluenceRequest('GET', `/spaces/${spaceId}/pages?title=${encodeURIComponent(PAGE_TITLE)}&limit=1`);
    
    let pageId = null;
    if (searchResponse.data.results && searchResponse.data.results.length > 0) {
      pageId = searchResponse.data.results[0].id;
      console.log(`✓ Page exists (ID: ${pageId})\n`);
    } else {
      console.log(`✓ Page does not exist, will create new page\n`);
    }
    
    // Convert markdown to Confluence format
    const confluenceContent = markdownToConfluence(markdownContent);
    
    // Create or update page
    const pageBody = {
      type: 'page',
      title: PAGE_TITLE,
      spaceId: spaceId,
      body: {
        storage: {
          value: confluenceContent,
          representation: 'storage'
        }
      }
    };
    
    let response;
    if (pageId) {
      // Update existing page
      console.log(`📝 Updating page: "${PAGE_TITLE}"...`);
      response = await confluenceRequest('PUT', `/pages/${pageId}`, pageBody);
      
      if (response.status === 200) {
        console.log(`✅ Page updated successfully!\n`);
        console.log(`Page URL: ${CONFLUENCE_HOST}/pages/${pageId}\n`);
      } else {
        console.error(`❌ Error updating page (Status: ${response.status})`);
        console.error(response.data);
        process.exit(1);
      }
    } else {
      // Create new page
      console.log(`📝 Creating new page: "${PAGE_TITLE}"...`);
      response = await confluenceRequest('POST', '/pages', pageBody);
      
      if (response.status === 201 || response.status === 200) {
        const newPageId = response.data.id;
        console.log(`✅ Page created successfully!\n`);
        console.log(`Page ID: ${newPageId}`);
        console.log(`Page URL: ${CONFLUENCE_HOST}/pages/${newPageId}\n`);
      } else {
        console.error(`❌ Error creating page (Status: ${response.status})`);
        console.error(response.data);
        process.exit(1);
      }
    }
    
    console.log('✅ Design review document published to Confluence!');
    console.log(`📍 Space: ${SPACE_KEY}`);
    console.log(`📄 Title: ${PAGE_TITLE}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the script
publishDesignReview();
