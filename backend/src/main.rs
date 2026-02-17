use axum::{
    body::Body,
    extract::Json,
    http::{header, Request, StatusCode},
    routing::post,
    Router,
};
use serde::{Deserialize, Serialize};
use tower_http::cors::CorsLayer;
use http::Method;

const MAX_TEXT_SIZE: usize = 10 * 1024; // 10KB

#[derive(Deserialize)]
struct HexRequest {
    text: String,
}

#[derive(Serialize)]
struct HexResponse {
    hex: String,
}

#[derive(Serialize)]
struct ErrorResponse {
    error: String,
}

fn text_to_hex(text: &str) -> String {
    hex::encode(text.as_bytes())
}

async fn to_hex(Json(request): Json<HexRequest>) -> Result<Json<HexResponse>, (StatusCode, Json<ErrorResponse>)> {
    if request.text.is_empty() {
        return Ok(Json(HexResponse { hex: String::new() }));
    }

    if request.text.len() > MAX_TEXT_SIZE {
        return Err((
            StatusCode::BAD_REQUEST,
            Json(ErrorResponse {
                error: "text exceeds maximum size of 10KB".to_string(),
            }),
        ));
    }

    let hex_result = text_to_hex(&request.text);

    Ok(Json(HexResponse { hex: hex_result }))
}

fn app() -> Router {
    let cors = CorsLayer::new()
        .allow_origin("http://localhost:5173".parse::<http::HeaderValue>().unwrap())
        .allow_methods([Method::POST, Method::OPTIONS])
        .allow_headers([header::CONTENT_TYPE]);

    Router::new()
        .route("/api/to-hex", post(to_hex))
        .layer(cors)
}

#[tokio::main]
async fn main() {
    let app = app();
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}

#[cfg(test)]
mod tests {
    use super::*;
    use tower::ServiceExt;

    #[test]
    fn test_text_to_hex_empty() {
        let result = text_to_hex("");
        assert_eq!(result, "");
    }

    #[test]
    fn test_text_to_hex_hello() {
        let result = text_to_hex("hello");
        assert_eq!(result, "68656c6c6f");
    }

    #[test]
    fn test_text_to_hex_hi_bang() {
        let result = text_to_hex("Hi!");
        assert_eq!(result, "486921");
    }

    #[test]
    fn test_text_to_hex_unicode() {
        let result = text_to_hex("café");
        // café in UTF-8: c a f é (4 chars, but é is 2 bytes)
        // c = 63, a = 61, f = 66, é = c3 a9
        assert_eq!(result, "636166c3a9");
    }

    #[tokio::test]
    async fn test_to_hex_endpoint() {
        let app = app();
        let req = Request::builder()
            .method("POST")
            .uri("/api/to-hex")
            .header(header::CONTENT_TYPE, "application/json")
            .body(Body::from(r#"{"text": "hello"}"#))
            .unwrap();
        let response = app.clone().oneshot(req).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
    }

    #[tokio::test]
    async fn test_to_hex_missing_field() {
        let app = app();
        let req = Request::builder()
            .method("POST")
            .uri("/api/to-hex")
            .header(header::CONTENT_TYPE, "application/json")
            .body(Body::from(r#"{}"#))
            .unwrap();
        let response = app.clone().oneshot(req).await.unwrap();
        // Axum returns UNPROCESSABLE_ENTITY for missing required field
        assert_eq!(response.status(), StatusCode::UNPROCESSABLE_ENTITY);
    }

    #[tokio::test]
    async fn test_to_hex_empty_string() {
        let app = app();
        let req = Request::builder()
            .method("POST")
            .uri("/api/to-hex")
            .header(header::CONTENT_TYPE, "application/json")
            .body(Body::from(r#"{"text": ""}"#))
            .unwrap();
        let response = app.clone().oneshot(req).await.unwrap();
        assert_eq!(response.status(), StatusCode::OK);
    }

    #[tokio::test]
    async fn test_to_hex_large_input() {
        let large_text = "x".repeat(MAX_TEXT_SIZE + 1);
        let app = app();
        let req = Request::builder()
            .method("POST")
            .uri("/api/to-hex")
            .header(header::CONTENT_TYPE, "application/json")
            .body(Body::from(format!(r#"{{"text": "{}"}}"#, large_text)))
            .unwrap();
        let response = app.clone().oneshot(req).await.unwrap();
        assert_eq!(response.status(), StatusCode::BAD_REQUEST);
    }

    #[tokio::test]
    async fn test_cors_headers_present() {
        let app = app();
        let req = Request::builder()
            .method("OPTIONS")
            .uri("/api/to-hex")
            .header(header::ORIGIN, "http://localhost:5173")
            .header(header::ACCESS_CONTROL_REQUEST_METHOD, "POST")
            .body(Body::empty())
            .unwrap();
        let response = app.clone().oneshot(req).await.unwrap();
        
        assert_eq!(response.status(), StatusCode::OK);
        assert!(response.headers().contains_key(header::ACCESS_CONTROL_ALLOW_ORIGIN));
        assert!(response.headers().contains_key(header::ACCESS_CONTROL_ALLOW_METHODS));
        assert!(response.headers().contains_key(header::ACCESS_CONTROL_ALLOW_HEADERS));
    }
}
