[Net.ServicePointManager]::SecurityProtocol = 'Tls12'
$ErrorActionPreference = 'Continue'
$failed = @()
function Step($t) { Write-Host ''; Write-Host "=== $t ===" -ForegroundColor Cyan; Write-Host '' }
function RunInstaller($name, $url) {
  $cmd = "[Net.ServicePointManager]::SecurityProtocol='Tls12'; iex ((New-Object Net.WebClient).DownloadString('$url'))"
  $p = Start-Process -FilePath 'powershell.exe' -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', $cmd -NoNewWindow -Wait -PassThru
  if ($p.ExitCode -ne 0) { $script:failed += $name }
}
Step '1/2 Msik (music bot)'
RunInstaller 'Msik' 'https://bot.labtoso.de/install.ps1'
Step '2/2 AIO (all-in-one bot)'
RunInstaller 'AIO' 'https://bot.labtoso.de/AIO/install.ps1'
Write-Host ''
if ($failed.Count -eq 0) { Write-Host 'Both bots are installed and up to date.' -ForegroundColor Green }
else { Write-Host ("Problem with: " + ($failed -join ', ') + ' (run this script again to retry)') -ForegroundColor Red }
Write-Host '  Msik: /web on your server'
Write-Host '  AIO:  /aio on your server'
Write-Host '  Update both: run this script again'
