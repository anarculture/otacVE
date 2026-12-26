#!/bin/sh
# arma publico/ con lo único que se sube: nada de docs, fuentes ni procedencias
set -eu
cd "$(dirname "$0")"
rm -rf publico
mkdir -p publico/js publico/assets
cp ./*.html CNAME publico/
cp -r css publico/
cp js/site.js publico/js/
cp -r assets/fonts assets/img assets/video publico/assets/
find publico -name '*.json' -delete
grep -l 'noindex' publico/*.html | sed 's/^/aún con noindex: /'
find publico -type f | sort
