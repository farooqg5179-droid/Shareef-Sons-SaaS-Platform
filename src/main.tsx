import React from "react";
import ReactDOM from "react-dom/client";
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { ConvexReactClient } from "convex/react";
import App from "./App";
import "./styles.css";

class AppErrorBoundary extends React.Component<React.PropsWithChildren, { error: string | null }> {
  state = { error: null as string | null };

  static getDerivedStateFromError(error: unknown) {
    return { error: error instanceof Error ? error.message : String(error) };
  }

  componentDidCatch(error: Error) {
    console.error("Application startup error:", error);
  }

  render() {
    if (this.state.error) {
      return (
        <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#faf9f6", color: "#25221c", fontFamily: "Arial, sans-serif" }}>
          <section style={{ width: "100%", maxWidth: 560, padding: 28, background: "#fff", border: "1px solid #e8e1d3", borderRadius: 14 }}>
            <div style={{ color: "#a47b32", fontSize: 13, letterSpacing: 2, fontWeight: 700 }}>SHAREEF SONS EVENTS ORGANIZER</div>
            <h1 style={{ fontSize: 25, margin: "16px 0 8px" }}>Website connection issue</h1>
            <p style={{ lineHeight: 1.6 }}>The website opened, but its data service returned an error. The public page cannot finish loading until the new backend is configured and deployed.</p>
            <p style={{ fontSize: 13, color: "#665f53", overflowWrap: "anywhere" }}>Technical detail: {this.state.error}</p>
            <p style={{ lineHeight: 1.6 }}>Please try again later. Your existing website and old database have not been changed.</p>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

const url = import.meta.env.VITE_CONVEX_URL;
if (!url) {
  throw new Error("VITE_CONVEX_URL is missing from the website environment variables.");
}
const client = new ConvexReactClient(url);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <ConvexAuthProvider client={client}>
        <App />
      </ConvexAuthProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);
