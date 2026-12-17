$ErrorActionPreference = "Stop"
$Port = 8080
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Prefix = "http://127.0.0.1:$Port/"

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".webp" = "image/webp"
  ".ico"  = "image/x-icon"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($Prefix)
$AdminUrl = "$($Prefix)admin.html"
try {
  $listener.Start()
} catch {
  # If already running on port 8080, just open the window
  Start-Process "msedge" "--app=$AdminUrl" -ErrorAction SilentlyContinue
  exit 0
}

Write-Host "Sri Kandan Villas POS Admin running at $AdminUrl" -ForegroundColor Green
Write-Host "Keep this window open while using the POS. Press Ctrl+C to stop." -ForegroundColor Yellow

$chrome = Get-Command chrome -ErrorAction SilentlyContinue
$edge = Get-Command msedge -ErrorAction SilentlyContinue
if ($chrome) {
  Start-Process $chrome.Source "--app=$AdminUrl"
} elseif ($edge) {
  Start-Process $edge.Source "--app=$AdminUrl"
} else {
  Start-Process $AdminUrl
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $reqPath = $ctx.Request.Url.AbsolutePath.TrimStart('/')
    if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = "admin.html" }
    $safeRel = $reqPath -replace '/', [IO.Path]::DirectorySeparatorChar
    $filePath = [IO.Path]::GetFullPath((Join-Path $Root $safeRel))

    if (-not $filePath.StartsWith($Root, [StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $filePath -PathType Leaf)) {
      $ctx.Response.StatusCode = 404
      $bytes = [Text.Encoding]::UTF8.GetBytes("Not Found")
      $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      $ctx.Response.Close()
      continue
    }

    $ext = [IO.Path]::GetExtension($filePath).ToLowerInvariant()
    $ctx.Response.ContentType = if ($MimeTypes.ContainsKey($ext)) { $MimeTypes[$ext] } else { "application/octet-stream" }
    $ctx.Response.Headers.Add("Cache-Control", "no-store")
    $bytes = [IO.File]::ReadAllBytes($filePath)
    $ctx.Response.ContentLength64 = $bytes.Length
    $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
    $ctx.Response.Close()
  }
} finally {
  $listener.Stop()
}
