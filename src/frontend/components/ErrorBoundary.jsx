import React from "react";

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Futsorteio render error:", error, errorInfo);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            background: "#111827",
            color: "#f9fafb",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <div style={{ maxWidth: 720, width: "100%", background: "#1f2937", borderRadius: 12, padding: 20 }}>
            <h1 style={{ marginBottom: 12, fontSize: 24 }}>Erro ao renderizar a aplicacao</h1>
            <p style={{ marginBottom: 12 }}>
              Abra o console do navegador para mais detalhes. A mensagem capturada foi:
            </p>
            <pre
              style={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                background: "#0f172a",
                padding: 12,
                borderRadius: 8,
                overflow: "auto",
              }}
            >
              {String(this.state.error?.stack || this.state.error?.message || this.state.error)}
            </pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
