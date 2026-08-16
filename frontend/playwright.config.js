# Playwright Configuration

[build]
maxFailures = 3

[webServer]
command = npm start
url = http://localhost:3000
reuseExistingServer = false

[[use]]
browserName = chromium
headless = false
screenshot = only-on-failure
video = retain-on-failure
trace = on-first-retry
