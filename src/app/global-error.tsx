"use client";

import { ROUTES } from "@/config/app";

/**
 * Last resort, when even the main layout fails. It cannot count on the app's styles, so it only
 * has plain text and inline styles. Never shows or logs the error itself: it could carry personal data.
 */
export default function GlobalError() {
  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          padding: "2rem 1rem",
          background: "#ebf1f2",
          color: "#10252c",
          font: "1.125rem/1.5 system-ui, sans-serif",
        }}
      >
        <h1>O app não abriu</h1>
        <p>O problema é nosso, não seu. Recarregue a página em alguns instantes.</p>
        <p>
          Em uma emergência, <a href="tel:192">ligue para o SAMU, 192</a>, ou abra a{" "}
          <a href={ROUTES.emergency}>página de emergência</a>.
        </p>
      </body>
    </html>
  );
}
