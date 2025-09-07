import React from "react";
import { useRouteError, Link } from "react-router-dom";

const ErrorBoundary = () => {
  const error = useRouteError();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, var(--bg-primary) 0%, var(--bg-secondary) 100%)",
        padding: "20px",
      }}
    >
      <div
        style={{
          textAlign: "center",
          background: "var(--surface-primary)",
          padding: "60px 40px",
          borderRadius: "20px",
          boxShadow: "var(--shadow-xl)",
          border: "1px solid var(--border-primary)",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <div
          style={{
            fontSize: "4rem",
            marginBottom: "20px",
          }}
        >
          🎮
        </div>

        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "800",
            color: "var(--main-color)",
            marginBottom: "16px",
          }}
        >
          {error?.status === 404
            ? "Page Not Found"
            : "Oops! Something went wrong"}
        </h1>

        <p
          style={{
            fontSize: "1.2rem",
            color: "var(--text-secondary)",
            marginBottom: "32px",
            lineHeight: "1.6",
          }}
        >
          {error?.status === 404
            ? "The page you're looking for doesn't exist or has been moved."
            : "We encountered an unexpected error. Don't worry, our team has been notified!"}
        </p>

        {error?.status === 404 && (
          <p
            style={{
              fontSize: "1rem",
              color: "var(--text-tertiary)",
              marginBottom: "32px",
              background: "var(--surface-secondary)",
              padding: "12px 16px",
              borderRadius: "8px",
              fontFamily: "monospace",
            }}
          >
            Error: {error.statusText || error.message}
          </p>
        )}

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link
            to="/"
            style={{
              background: "var(--main-color)",
              color: "white",
              padding: "14px 28px",
              borderRadius: "12px",
              textDecoration: "none",
              fontWeight: "600",
              fontSize: "1rem",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
            onMouseOver={(e) => {
              e.target.style.background = "var(--main-color-hover)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "var(--main-color)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            🏠 Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            style={{
              background: "var(--surface-secondary)",
              color: "var(--text-primary)",
              padding: "14px 28px",
              borderRadius: "12px",
              border: "2px solid var(--border-primary)",
              fontWeight: "600",
              fontSize: "1rem",
              cursor: "pointer",
              transition: "all 0.3s ease",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
            }}
            onMouseOver={(e) => {
              e.target.style.background = "var(--surface-hover)";
              e.target.style.borderColor = "var(--main-color)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = "var(--surface-secondary)";
              e.target.style.borderColor = "var(--border-primary)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            ← Go Back
          </button>
        </div>

        <div
          style={{
            marginTop: "40px",
            padding: "20px",
            background: "var(--surface-tertiary)",
            borderRadius: "12px",
            fontSize: "0.9rem",
            color: "var(--text-secondary)",
          }}
        >
          <p style={{ marginBottom: "12px" }}>
            <strong>Popular Pages:</strong>
          </p>
          <div
            style={{
              display: "flex",
              gap: "12px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/products"
              style={{ color: "var(--main-color)", textDecoration: "none" }}
            >
              Products
            </Link>
            <Link
              to="/cards"
              style={{ color: "var(--main-color)", textDecoration: "none" }}
            >
              Gaming Cards
            </Link>
            <Link
              to="/cart"
              style={{ color: "var(--main-color)", textDecoration: "none" }}
            >
              Cart
            </Link>
            <Link
              to="/contact"
              style={{ color: "var(--main-color)", textDecoration: "none" }}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ErrorBoundary;
