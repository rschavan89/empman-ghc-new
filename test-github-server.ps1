# Set GitHub token from environment variable
# $env:GITHUB_TOKEN should be set before running this script

$process = New-Object System.Diagnostics.ProcessStartInfo
$process.FileName = "node"
$process.Arguments = "mcp-servers/github-server.js"
$process.RedirectStandardInput = $true
$process.RedirectStandardOutput = $true
$process.RedirectStandardError = $true
$process.UseShellExecute = $false
$process.CreateNoWindow = $true
$process.EnvironmentVariables["GITHUB_TOKEN"] = $env:GITHUB_TOKEN

$p = [System.Diagnostics.Process]::Start($process)

# Send test request
$testRequest = '{"jsonrpc":"2.0","id":1,"method":"get_authenticated_user","params":{}}'
$p.StandardInput.WriteLine($testRequest)
$p.StandardInput.Flush()
$p.StandardInput.Close()

# Read output with timeout
$output = $null
$p.WaitForExit(5000)
if (-not $p.HasExited) {
  $p.Kill()
}

$output = $p.StandardOutput.ReadToEnd()
$stderr = $p.StandardError.ReadToEnd()

if ($output) {
  Write-Host "Output:"
  Write-Host $output
}
if ($stderr) {
  Write-Host "Error:"
  Write-Host $stderr
}
