# Centro OTAC — sitio web

Landing estático (HTML + CSS + JS sin build) del Centro de Sanación OTAC Venezuela. Se publica en GitHub Pages.

- Producto, público y tono: `PRODUCT.md`. Sistema visual: `DESIGN.md`.
- Español neutro latinoamericano, "tú". Nunca voseo.
- Todo lo que llega a `main` se publica solo en https://otacsana.me (`.github/workflows/pages.yml`, que corre `publicar.sh`).
- En local, no publicar ni tocar `publico/` sin orden explícita.

## Agent skills

### Issue tracker

Issues y specs viven como GitHub issues del repo de este proyecto (`gh` CLI). See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: un `GLOSSARY.md` y `docs/adr/` en la raíz, creados solo cuando hagan falta. See `docs/agents/domain.md`.
