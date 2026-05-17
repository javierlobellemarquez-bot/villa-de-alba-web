$baseDir = "c:\Users\a\Desktop\Fotos Villa de alba"
$assetsImgDir = Join-Path $baseDir "assets\images"
$folders = @("exterior", "piscina", "cocina", "salon", "dormitorios", "banos", "recreo", "parque_infantil", "otros")

foreach ($f in $folders) {
    $dir = Join-Path $assetsImgDir $f
    if (-not (Test-Path $dir)) {
        New-Item -ItemType Directory -Path $dir -Force | Out-Null
    }
}

$movedCounts = @{}
foreach ($f in $folders) {
    $movedCounts[$f] = 0
}

$extensions = @("*.jpg", "*.jpeg", "*.png", "*.webp")
$files = Get-ChildItem -Path $baseDir -Include $extensions -Recurse -File

foreach ($file in $files) {
    $filename = $file.Name.ToLower()
    $parentDir = $file.Directory.Name.ToLower()
    $grandParentDir = $file.Directory.Parent.FullName.ToLower()
    
    # Check if already in assets/images/*
    if ($grandParentDir -eq $assetsImgDir.ToLower() -and $folders -contains $parentDir) {
        continue
    }
    
    $destFolder = "otros"
    if ($filename -match "piscina|pool") {
        $destFolder = "piscina"
    } elseif ($filename -match "cocina") {
        $destFolder = "cocina"
    } elseif ($filename -match "dormitorio|habitacion") {
        $destFolder = "dormitorios"
    } elseif ($filename -match "baño|bath|bano") {
        $destFolder = "banos"
    } elseif ($filename -match "salon") {
        $destFolder = "salon"
    } elseif ($filename -match "exterior|jardin") {
        $destFolder = "exterior"
    } elseif ($filename -match "parque|infantil") {
        $destFolder = "parque_infantil"
    } elseif ($filename -match "recreo") {
        $destFolder = "recreo"
    }

    $destPathFolder = Join-Path $assetsImgDir $destFolder
    $destPath = Join-Path $destPathFolder $file.Name
    
    if (Test-Path $destPath) {
        if ($file.FullName -eq $destPath) { continue }
        $counter = 1
        $base = $file.BaseName
        $ext = $file.Extension
        while (Test-Path $destPath) {
            $newName = "${base}_${counter}${ext}"
            $destPath = Join-Path $destPathFolder $newName
            $counter++
        }
    }
    
    Move-Item -Path $file.FullName -Destination $destPath -Force
    $movedCounts[$destFolder]++
}

Write-Host "=== Resumen de Archivos Movidos ==="
$total = 0
foreach ($f in $folders) {
    $count = $movedCounts[$f]
    Write-Host "- $($f): $count archivos"
    $total += $count
}
Write-Host "Total archivos procesados: $total"
