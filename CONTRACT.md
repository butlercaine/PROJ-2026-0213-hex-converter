# API Contract — PROJ-2026-0213-hex-converter

## Data Models

### HexRequest
```json
{
  "text": "string (UTF-8, required, max 10KB)"
}
```

### HexResponse
```json
{
  "hex": "string (lowercase hex, e.g. '68656c6c6f')"
}
```

### ErrorResponse
```json
{
  "error": "string (human-readable message)"
}
```

## Endpoints

### POST /api/to-hex
- **Request Body:** HexRequest (application/json)
- **Success Response:** 200 OK → HexResponse
- **Error Responses:**
  - 400 Bad Request → ErrorResponse (missing/invalid `text` field, or text > 10KB)
  - 415 Unsupported Media Type → ErrorResponse (non-JSON content type)
- **CORS:** Allow origin `http://localhost:5173` (dev), configurable for prod
- **Performance:** < 100ms for inputs up to 10KB

## Conversion Spec

Each byte of the UTF-8 encoded input is converted to its 2-character lowercase hexadecimal representation, concatenated.

Examples:
- `"hello"` → `"68656c6c6f"`
- `""` (empty) → `""`
- `"Hi!"` → `"486921"`

## CORS Headers

```
Access-Control-Allow-Origin: http://localhost:5173
Access-Control-Allow-Methods: POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
```

## Frontend Integration

```javascript
const response = await fetch('http://localhost:3000/api/to-hex', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: inputValue })
});
const data = await response.json();
// data.hex contains the result
```

## Ports
- **Backend:** 3000
- **Frontend (dev):** 5173 (Vite default)

## Naming Conventions
- Backend: snake_case (Rust)
- Frontend: camelCase (JavaScript/React)
- API: camelCase JSON keys (no — use snake_case-free single words: `text`, `hex`, `error`)
