# UTM Builder + Validator

Web tool local para construir y diagnosticar URLs con parámetros UTM consistentes. Vanilla HTML, CSS y JS. Cero uploads, cero tracking, cero backend.

Por [Antonio Luis Pérez Carmona](https://alpc-data-analyst.github.io/antonioluisperez.github.io/), Data Analyst en Málaga.

Segundo tool público tras [Blurr Tool](https://alpc-data-analyst.github.io/blurr-tool/).

## Qué hace

**Builder**. Formulario con inputs para URL base y los 6 parámetros UTM estándar, más selector de plantilla por canal (Email, Google Ads, Meta Ads, LinkedIn Ads, Organic Social, Influencer / Partner, QR / Print). Preview en vivo de la URL final, copia al portapapeles y botón de limpiar.

**Validator**. Pega una URL y la tool la diagnostica: parámetros requeridos que faltan, valores vacíos, duplicados, espacios, mayúsculas, caracteres no ASCII y parámetros UTM no estándar. Salida en tabla con resumen "X errores, Y warnings".

**Bulk**. Pega un CSV con `source,medium,campaign,term,content` y genera todas las URLs de golpe usando la URL base del Builder. Copia todas o descarga como CSV.

**Recientes**. Las últimas 10 URLs generadas se guardan en `localStorage` de tu navegador. Nada sale de ahí.

**Modo estricto** (toggle con persistencia). Eleva a error: valores fuera de snake_case, no ASCII, y medium fuera del set estándar (`email, cpc, social, organic, referral, display, affiliate, print`).

**Bilingüe ES/EN** con toggle en la cabecera. Autodetección por `navigator.language` la primera vez.

## Stack

- HTML + CSS + JS vanilla. Cero framework, cero build step.
- Google Fonts: Inter, Space Grotesk, JetBrains Mono.
- Font Awesome 6 vía CDN.
- PapaParse vía CDN (solo en la tab Bulk).

## Cómo arrancarlo en local

Clona el repo y abre `index.html` en cualquier navegador moderno. No hay servidor, no hay dependencias locales.

```
git clone https://github.com/alpc-data-analyst/utm-builder.git
cd utm-builder
```

Doble click en `index.html` o:

```
# Windows
start index.html

# macOS
open index.html

# Linux
xdg-open index.html
```

Si prefieres un servidor estático simple para evitar limitaciones de `file://`:

```
python3 -m http.server 8080
# luego abre http://localhost:8080
```

## Cómo deployar en GitHub Pages

1. Push a `main`.
2. Settings → Pages → Source = `Deploy from a branch`, Branch = `main`, folder = `/ (root)`.
3. La URL queda tipo `https://alpc-data-analyst.github.io/utm-builder/`.

## Privacidad

Ningún dato se envía a servidores externos. El único tráfico saliente son las CDNs de fuentes, iconos y PapaParse la primera vez que cargas la página (cacheadas después). No hay GA, no hay pixels, no hay cookies propias.

Todo lo que escribes vive en tu pestaña y, en caso de recientes y preferencias, en `localStorage`. Borra la pestaña y, si quieres, `localStorage` desde las DevTools.

## Licencia

MIT.
