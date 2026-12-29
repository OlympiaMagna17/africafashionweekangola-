import type { Metadata } from "next";
import { metadatosPortada } from "@/lib/seo";

// La dirección sin idioma lleva a la portada en portugués. No se usa redirect():
// en una web estática genera una página sin título ni imagen al compartirla.
export function generateMetadata(): Promise<Metadata> {
  return metadatosPortada("pt");
}

export default function RootPage() {
  return (
    <html lang="pt">
      <head>
        <meta httpEquiv="refresh" content="0; url=/pt" />
      </head>
      <body style={{ backgroundColor: "#F8F6F1" }}>
        <noscript>
          <a href="/pt">Africa Fashion Week Angola</a>
        </noscript>
      </body>
    </html>
  );
}
