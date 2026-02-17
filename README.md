# Hex Converter — Developer Documentation

A modern web application that converts text input to hexadecimal representation.

## Overview

- **Purpose:** Convert any text to its hexadecimal (UTF-8 byte) representation
- **Frontend:** React 19 + Vite (port 5173)
- **Backend:** Rust Axum (port 3000)
- **Stateless:** No data persistence

## Prerequisites

- **Node.js** 18+ (for frontend)
- **Rust/Cargo** (for backend)
- **npm** or **yarn**

## Running the Application

### Option 1: Run Both Separately (Recommended for Development)

**Terminal 1 — Backend:**
```bash
cd backend
cargo run
# Server runs on http://localhost:3000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:5173
```

### Option 2: Production Build

**Backend:**
```bash
cd backend
cargo build --release
# Binary at: target/release/hex-converter
```

**Frontend:**
```bash
cd frontend
npm run build
# Built files at: frontend/dist/
```

## API Documentation

### POST /api/to-hex

Converts text to hexadecimal representation.

**Request:**
```bash
curl -X POST http://localhost:3000/api/to-hex \
  -H "Content-Type: application/json" \
  -d '{"text": "hello"}'
```

**Response (success):**
```json
{
  "hex": "68656c6c6f"
}
```

**Response (error):**
```json
{
  "error": "Missing text field"
}
```

### Conversion Examples

| Input | Output |
|-------|--------|
| `"hello"` | `"68656c6c6f"` |
| `""` (empty) | `""` |
| `"Hi!"` | `"486921"` |
| `"世界"` | `"e4b896e7958b"` |

### Error Responses

| Status | Condition |
|--------|-----------|
| 400 | Missing `text` field or text > 10KB |
| 415 | Non-JSON content type |

### CORS

Dev environment allows origin `http://localhost:5173`.

## Project Structure

```
hex-converter/
├── backend/
│   ├── Cargo.toml
│   └── src/main.rs     # Axum server, /api/to-hex endpoint
├── frontend/
│   ├── src/
│   │   ├── App.jsx     # Main React component
│   │   ├── App.css     # Component styles
│   │   └── index.css   # Global styles
│   ├── vite.config.js
│   └── package.json
├── CONTRACT.md         # API specification
├── PROJECT_BRIEF.md    # Project requirements
└── DECISIONS.md        # Architectural decisions
```

## Ports

| Service | Port |
|---------|------|
| Frontend (dev) | 5173 |
| Backend | 3000 |

---

*Built with React 19 + Vite + Rust Axum*
