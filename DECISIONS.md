# DECISIONS.md — PROJ-2026-0213-hex-converter

> Architectural and implementation decisions for the hex converter web application.

## Decision Log

| ID | Date | Decision | Rationale |
|----|------|----------|----------|
| D001 | 2026-02-13 | **Use Axum as Rust web framework** | Chosen over Actix-web. Axum has simpler API, better ergonomics, and integrates well with tokio. Sufficient for single-endpoint use case. |
| D002 | 2026-02-13 | **Use Vite as frontend build tool** | Vite provides fast HMR, modern defaults, and excellent React integration. Used `@vitejs/plugin-react` for Fast Refresh. |
| D003 | 2026-02-13 | **Dark theme: ~#0a0a0a background** | Applied design reference interpretation. Dark background (#0a0a0a), white text, subtle card borders. No Tailwind CSS used—plain CSS for styling. |
| D004 | 2026-02-13 | **Stateless backend** | No persistence. Each request is independent. Simplifies deployment and scaling. |
| D005 | 2026-02-13 | **CORS: localhost:5173 only** | Restrictive CORS for dev security. Allow origin configurable for production deployment. |

---

## Implementation Notes

### Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Frontend | React | 19.2.0 |
| Frontend Build | Vite | 7.3.1 |
| Backend | Rust Axum | 0.7 |
| Backend Runtime | tokio | 1.x |

### API Contract Compliance

- **Endpoint:** `POST /api/to-hex`
- **Request:** `{"text": "string"}`
- **Response:** `{"hex": "lowercase hex"}`
- **Errors:** `{"error": "message"}` with appropriate HTTP status
- **Max input:** 10KB
- **Performance target:** <100ms

### Design Interpretation

The design references in `/Users/caine/Research/UIUX/Black` were interpreted as:
- Dark background: `#0a0a0a`
- White text for contrast
- Subtle card borders
- Clean, minimal aesthetic

---

## File Structure

```
PROJ-2026-0213-hex-converter/
├── backend/
│   ├── Cargo.toml
│   └── src/main.rs
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
├── CONTRACT.md
├── PROJECT_BRIEF.md
└── docs/
    └── design-ref-*.png
```

---

*Last updated: 2026-02-13*
