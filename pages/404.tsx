// pages/404.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        maxWidth: "1280px",
        margin: "0 auto",
        padding: "0 20px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "70vh",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex" }}>
          <h2
            style={{
              fontSize: "100px",
              fontWeight: "bold",
              color: "#000037",
              lineHeight: 1,
              margin: 0,
            }}
          >
            4
          </h2>
          <h2
            style={{
              fontSize: "100px",
              fontWeight: "bold",
              color: "#c1d72d",
              lineHeight: 1,
              margin: 0,
            }}
          >
            0
          </h2>
          <h2
            style={{
              fontSize: "100px",
              fontWeight: "bold",
              color: "#000037",
              lineHeight: 1,
              margin: 0,
            }}
          >
            4
          </h2>
        </div>

        <h2
          style={{
            textTransform: "capitalize",
            fontSize: "55px",
            fontWeight: "bold",
            color: "#c1d72d",
            margin: 0,
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            fontSize: "18px",
            color: "#212529",
            lineHeight: "30px",
            maxWidth: "580px",
            margin: 0,
          }}
        >
          The page you were looking for could not be found. It might have been
          removed, renamed, or did not exist in the first place.
        </p>

        <Link
          href="/"
          style={{
            backgroundColor: "#c1d72d",
            color: "#000",
            border: "none",
            borderRadius: "4px",
            padding: "14px 32px",
            fontSize: "14px",
            cursor: "pointer",
            textDecoration: "none",
          }}
        >
          <span style={{ textDecoration: "underline" }}>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
