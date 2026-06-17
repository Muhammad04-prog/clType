import { useRouteError, isRouteErrorResponse, Link } from "react-router-dom";

const ErrorBoundary = () => {
  const error = useRouteError();

  let message = "Что-то пошло не так.";
  let status = "";

  if (isRouteErrorResponse(error)) {
    status = `${error.status} ${error.statusText}`;
    message = error.data?.message || message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      fontFamily: "sans-serif",
      backgroundColor: "#f9fafb",
      color: "#111827",
    }}>
      <h1 style={{ fontSize: "4rem", margin: 0, color: "#ef4444" }}>
        {status || "Ошибка"}
      </h1>
      <p style={{ fontSize: "1.2rem", marginTop: "1rem", color: "#6b7280" }}>
        {message}
      </p>
      <Link
        to="/"
        style={{
          marginTop: "2rem",
          padding: "0.75rem 1.5rem",
          backgroundColor: "#3b82f6",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        На главную
      </Link>
    </div>
  );
};

export default ErrorBoundary;
