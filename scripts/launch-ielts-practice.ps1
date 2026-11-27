param(
    [switch]$NoOpenBrowser
)

$ErrorActionPreference = "SilentlyContinue"
$projectDir = Split-Path -Parent $PSScriptRoot
$url = "http://localhost:3000"

function Test-TcpPort {
    param(
        [string]$HostName = "127.0.0.1",
        [int]$Port,
        [int]$TimeoutMs = 300
    )
    $client = New-Object System.Net.Sockets.TcpClient
    try {
        $iar = $client.BeginConnect($HostName, $Port, $null, $null)
        $connected = $iar.AsyncWaitHandle.WaitOne($TimeoutMs, $false)
        if ($connected -and $client.Connected) {
            $client.EndConnect($iar) | Out-Null
            return $true
        }
        return $false
    } catch {
        return $false
    } finally {
        $client.Close()
    }
}

# 1. Tự động bật Supabase cục bộ ngầm nếu Docker đang chạy mà cổng 55321 chưa mở
if (-not (Test-TcpPort -Port 55321)) {
    $dockerCmd = Get-Command docker.exe -ErrorAction SilentlyContinue
    if ($dockerCmd) {
        & $dockerCmd.Source info *> $null
        if ($LASTEXITCODE -eq 0) {
            Start-Process -FilePath "cmd.exe" `
                -ArgumentList '/c npx.cmd supabase start -x vector,imgproxy,edge-runtime,logflare' `
                -WorkingDirectory $projectDir `
                -WindowStyle Hidden
        }
    }
}

# 2. Tự động khởi chạy server Next.js ngầm ở cổng 3000 nếu chưa chạy
if (-not (Test-TcpPort -Port 3000)) {
    $buildIdFile = Join-Path $projectDir ".next\BUILD_ID"
    if (-not (Test-Path $buildIdFile)) {
        $buildProc = Start-Process -FilePath "cmd.exe" `
            -ArgumentList '/c npm.cmd run build' `
            -WorkingDirectory $projectDir `
            -WindowStyle Hidden `
            -PassThru
        $buildProc.WaitForExit()
    }

    $nodeCmd = Get-Command node.exe -ErrorAction SilentlyContinue
    $nextBin = Join-Path $projectDir "node_modules\next\dist\bin\next"

    if ($nodeCmd -and (Test-Path $nextBin)) {
        Start-Process -FilePath $nodeCmd.Source `
            -ArgumentList "`"$nextBin`" start -p 3000" `
            -WorkingDirectory $projectDir `
            -WindowStyle Hidden
    } else {
        Start-Process -FilePath "cmd.exe" `
            -ArgumentList '/c npm.cmd run start -- -p 3000' `
            -WorkingDirectory $projectDir `
            -WindowStyle Hidden
    }

    # Chờ tối đa 25 giây cho tới khi cổng 3000 sẵn sàng phục vụ
    for ($i = 0; $i -lt 100; $i++) {
        if (Test-TcpPort -Port 3000) {
            break
        }
        Start-Sleep -Milliseconds 250
    }
}

# 3. Mở trang web trực tiếp bằng Microsoft Edge
if (-not $NoOpenBrowser) {
    $edgePaths = @(
        "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
    )
    $edgeExe = $edgePaths | Where-Object { Test-Path $_ } | Select-Object -First 1

    if ($edgeExe) {
        Start-Process -FilePath $edgeExe -ArgumentList $url
    } else {
        Start-Process $url
    }
}
