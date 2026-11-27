# Draws public/og.png (1200x630), the preview image for links shared on LinkedIn, Slack or Teams.
# Windows only (System.Drawing). Run from the project folder:
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/og-image.ps1
# Uses Segoe UI, because System.Drawing can't load the site's woff2 font.

Add-Type -AssemblyName System.Drawing

$W = 1200; $H = 630
$out = Join-Path (Split-Path -Parent $PSScriptRoot) 'public\og.png'

$ink = [System.Drawing.ColorTranslator]::FromHtml('#1f2430')
$amber = [System.Drawing.ColorTranslator]::FromHtml('#e9b24e')
$muted = [System.Drawing.Color]::FromArgb(190, 255, 255, 255)

$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = 'AntiAlias'
$g.TextRenderingHint = 'AntiAliasGridFit'
$g.Clear($ink)

# Warm glow in the top-right corner, like the contact band on the site.
$glow = New-Object System.Drawing.Drawing2D.GraphicsPath
$glow.AddEllipse(560, -420, 1100, 900)
$glowBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush $glow
$glowBrush.CenterColor = [System.Drawing.Color]::FromArgb(90, 233, 178, 78)
$glowBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 233, 178, 78))
$g.FillPath($glowBrush, $glow)

function New-RoundedRect([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $p = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $p.AddArc($x, $y, $d, $d, 180, 90)
  $p.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $p.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $p.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $p.CloseFigure()
  return $p
}

$left = 80

# "MK" mark
$mark = New-RoundedRect $left 80 64 64 14
$g.FillPath((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 15, 18, 25))), $mark)
$g.DrawPath((New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(60, 255, 255, 255)), 1.5), $mark)
$markFont = New-Object System.Drawing.Font 'Segoe UI', 22, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
$center = New-Object System.Drawing.StringFormat
$center.Alignment = 'Center'; $center.LineAlignment = 'Center'
$g.DrawString('MK', $markFont, (New-Object System.Drawing.SolidBrush $amber), (New-Object System.Drawing.RectangleF $left, 80, 64, 64), $center)

# Typographic format: no extra padding, so every line starts exactly at $left.
$typo = [System.Drawing.StringFormat]::GenericTypographic
$white = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::White)
$nameFont = New-Object System.Drawing.Font 'Segoe UI', 92, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString('Michal Kopčil', $nameFont, $white, ($left - 4), 214, $typo)

$roleFont = New-Object System.Drawing.Font 'Segoe UI Semibold', 44, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString('Fullstack Developer · RAG & LLM apps', $roleFont, (New-Object System.Drawing.SolidBrush $amber), ($left - 2), 338, $typo)

$stackFont = New-Object System.Drawing.Font 'Segoe UI', 30, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
$g.DrawString('Python · React · TypeScript', $stackFont, (New-Object System.Drawing.SolidBrush $muted), $left, 404, $typo)

# Bottom line: the thesis in one sentence, with a thin rule above it.
$g.DrawLine((New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(45, 255, 255, 255)), 1.5), $left, 500, ($W - 80), 500)
$footFont = New-Object System.Drawing.Font 'Segoe UI Semibold', 26, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
# Double quotes: PowerShell reads a typographic apostrophe as the end of a single-quoted string.
$g.DrawString("Czech RAG assistant · NXP-awarded master’s thesis", $footFont, $white, $left, 534, $typo)
$urlFont = New-Object System.Drawing.Font 'Segoe UI', 24, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
$right = New-Object System.Drawing.StringFormat
$right.Alignment = 'Far'
$g.DrawString('michal-kopcil.vercel.app', $urlFont, (New-Object System.Drawing.SolidBrush $muted), (New-Object System.Drawing.RectangleF 0, 531, ($W - 80), 40), $right)

$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
Write-Output "Saved $out"
