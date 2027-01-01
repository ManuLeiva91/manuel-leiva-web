<#
  Copia el encabezado, el bloque de contacto y el pie (tools/plantillas/) a todas las páginas del sitio.
  Es una ayuda para quien edita; el sitio publicado sigue siendo HTML puro, sin build ni dependencias.

  Uso (desde la raíz del proyecto):   powershell -File tools\aplicar-layout.ps1

  Cada página tiene marcas como  <!--LAYOUT:HEADER--> ... <!--/LAYOUT:HEADER-->  (también CONTACTO y FOOTER).
  Lo que hay entre las marcas se reemplaza. Para cambiar el menú o el pie: editar la plantilla y correr el script.
  Para sumar una página nueva: agregarla a la lista $paginas y poner las marcas vacías en su HTML.
  Las páginas en inglés (en\) usan las plantillas de tools\plantillas\en\.
  El botón EN / ES lleva a la dirección que figura en el <link rel="alternate" hreflang="..."> de cada página.
#>
$raiz = Split-Path $PSScriptRoot -Parent
$plantillas = Join-Path $PSScriptRoot 'plantillas'
$utf8 = New-Object System.Text.UTF8Encoding($false)

$paginas = @(
  @{ f = 'index.html';            base = './';  activo = 'inicio' },
  @{ f = 'charlas\index.html';    base = '../'; activo = 'charlas' },
  @{ f = 'videos\index.html';     base = '../'; activo = 'videos' },
  @{ f = 'sobre-mi\index.html';   base = '../'; activo = 'sobre-mi' },
  @{ f = 'blog\index.html';       base = '../'; activo = 'blog' },
  @{ f = 'herramientas\index.html'; base = '../'; activo = 'herramientas' },
  @{ f = 'en\index.html';         base = '../';    activo = 'inicio';       en = $true },
  @{ f = 'en\talks\index.html';   base = '../../'; activo = 'charlas';      en = $true },
  @{ f = 'en\videos\index.html';  base = '../../'; activo = 'videos';       en = $true },
  @{ f = 'en\about\index.html';   base = '../../'; activo = 'sobre-mi';     en = $true },
  @{ f = 'en\blog\index.html';    base = '../../'; activo = 'blog';         en = $true },
  @{ f = 'en\tools\index.html';   base = '../../'; activo = 'herramientas'; en = $true }
)
# Todos los artículos del blog (cualquier .html dentro de /blog/ que no sea el índice)
Get-ChildItem (Join-Path $raiz 'blog') -Filter *.html -ErrorAction SilentlyContinue | Where-Object { $_.Name -ne 'index.html' } | ForEach-Object {
  $paginas += @{ f = ('blog\' + $_.Name); base = '../'; activo = 'blog' }
}
Get-ChildItem (Join-Path $raiz 'en\blog') -Filter *.html -ErrorAction SilentlyContinue | Where-Object { $_.Name -ne 'index.html' } | ForEach-Object {
  $paginas += @{ f = ('en\blog\' + $_.Name); base = '../../'; activo = 'blog'; en = $true }
}

$bloques = @{ HEADER = 'header.html'; CONTACTO = 'contacto.html'; FOOTER = 'footer.html' }
foreach ($p in $paginas) {
  $ruta = Join-Path $raiz $p.f
  if (-not (Test-Path $ruta)) { Write-Host "  (no existe) $($p.f)"; continue }
  $texto = [IO.File]::ReadAllText($ruta, $utf8)
  $cambios = 0
  if ($p.en) { $carpeta = Join-Path $plantillas 'en'; $otro = 'es'; $alt = $p.base + 'blog/' }
  else { $carpeta = $plantillas; $otro = 'en'; $alt = $p.base + 'en/blog/' }   # solo si la página no tiene traducción
  $m = [regex]::Match($texto, '<link rel="alternate" hreflang="' + $otro + '" href="https://manuleiva\.com/([^"]*)"')
  if ($m.Success) { $alt = $p.base + $m.Groups[1].Value }
  foreach ($b in $bloques.Keys) {
    $tpl = [IO.File]::ReadAllText((Join-Path $carpeta $bloques[$b]), $utf8).Trim()
    $tpl = $tpl.Replace('{{BASE}}', $p.base).Replace('{{ALT}}', $alt)
    if ($b -eq 'HEADER' -and $p.activo) { $tpl = $tpl.Replace('data-nav="' + $p.activo + '"', 'data-nav="' + $p.activo + '" aria-current="page"') }
    $patron = "<!--LAYOUT:$b-->.*?<!--/LAYOUT:$b-->"
    $nuevo = "<!--LAYOUT:$b-->`r`n$tpl`r`n<!--/LAYOUT:$b-->"
    if ([regex]::IsMatch($texto, $patron, [System.Text.RegularExpressions.RegexOptions]::Singleline)) {
      $texto = [regex]::Replace($texto, $patron, { param($m) $nuevo }, [System.Text.RegularExpressions.RegexOptions]::Singleline)
      $cambios++
    }
  }
  [IO.File]::WriteAllText($ruta, $texto, $utf8)
  Write-Host ("  {0,-45} {1} bloques" -f $p.f, $cambios)
}
Write-Host 'Listo.'
