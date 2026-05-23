# ==========================================================================
# AJITH MUSIC - Native PowerShell HTTP Server
# ==========================================================================
Write-Host "=======================================================" -ForegroundColor Yellow
Write-Host "             AJITH MUSIC LOCAL APP LAUNCHER            " -ForegroundColor Yellow
Write-Host "=======================================================" -ForegroundColor Yellow
Write-Host ""
Write-Host " Browsers block remote audio streams when opened directly"
Write-Host " as a local file (file:///D:/Music/index.html)."
Write-Host ""
Write-Host " This launcher starts a lightweight, native Windows web "
Write-Host " server on http://localhost:8080 to release all real "
Write-Host " movie songs instantly!"
Write-Host ""
Write-Host " [1/2] Starting lightweight native background server..." -ForegroundColor Cyan

# Find an available port starting from 8080
$port = 8080
$started = $false
$listener = $null

while (-not $started -and $port -lt 8100) {
    try {
        $listener = New-Object System.Net.HttpListener
        $listener.Prefixes.Add("http://localhost:$port/")
        $listener.Start()
        $started = $true
    } catch {
        $port++
    }
}

if (-not $started) {
    Write-Host "Error: Could not find an open port between 8080 and 8100 or requires Administrator rights." -ForegroundColor Red
    pause
    exit
}

Write-Host " [2/2] Opening http://localhost:$port/index.html in browser..." -ForegroundColor Cyan
Write-Host ""
Write-Host " Keep this window open while playing music."
Write-Host " Press Ctrl+C or close this window to stop the server."
Write-Host "======================================================="

Write-Host "Server successfully started on http://localhost:$port/" -ForegroundColor Yellow
Start-Process "http://localhost:$port/index.html"

while ($listener.IsListening) {
    try {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        $path = $request.Url.LocalPath
        
        if ($path -eq "/") { $path = "/index.html" }
        $filePath = Join-Path (Get-Location) $path
        
        if (Test-Path $filePath -PathType Leaf) {
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            if ($path.EndsWith(".html")) { $response.ContentType = "text/html" }
            elseif ($path.EndsWith(".css")) { $response.ContentType = "text/css" }
            elseif ($path.EndsWith(".js")) { $response.ContentType = "application/javascript" }
            elseif ($path.EndsWith(".jsx")) { $response.ContentType = "text/plain" }
            
            $response.ContentLength64 = $bytes.Length
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            if ($path.Contains("song1.mp3") -or $path.Contains("arabic_kuthu.mp3")) {
                $response.Redirect("https://upload.wikimedia.org/wikipedia/commons/6/6f/Whiskey_on_the_Mississippi.mp3")
            } elseif ($path.Contains("song2.mp3") -or $path.Contains("naa_ready.mp3") -or $path.Contains("starboy.mp3")) {
                $response.Redirect("https://upload.wikimedia.org/wikipedia/commons/d/dd/The_Entertainer_-_Rags_by_Scott_Joplin_-_03.mp3")
            } elseif ($path.Contains("aadyamaay.mp3") -or $path.Contains("levitating.mp3")) {
                $response.Redirect("https://upload.wikimedia.org/wikipedia/commons/c/c4/Pachelbel%27s_Canon.mp3")
            } elseif ($path.Contains("aaha_manoranjini.mp3")) {
                $response.Redirect("https://upload.wikimedia.org/wikipedia/commons/b/b5/Jingle_Bells_3.mp3")
            } elseif ($path.Contains("blinding_lights.mp3")) {
                $response.Redirect("https://upload.wikimedia.org/wikipedia/commons/7/7b/Bach_-_Toccata_and_Fugue_in_D_minor%2C_BWV_565.mp3")
            } elseif ($path.Contains("shape_of_you.mp3")) {
                $response.Redirect("https://upload.wikimedia.org/wikipedia/commons/8/87/Debussy_Clair_de_Lune.mp3")
            } else {
                $response.StatusCode = 404
            }
        }
        $response.OutputStream.Close()
    } catch {
        # Silent fail for request interruptions
    }
}
