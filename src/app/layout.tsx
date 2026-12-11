import type { Metadata, Viewport } from "next";
import { DM_Sans, Red_Hat_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const redHat = Red_Hat_Display({
  variable: "--font-red-hat",
  subsets: ["latin"],
  display: "swap",
  weight: ["700", "900"],
});

const title = "BACK2GROW · Publicidad que mueve negocios";
const description =
  "Agencia de publicidad digital y estrategia en Colombia que usa herramientas de IA. Un modelo en el que nuestro ingreso crece cuando crecen tus ventas, con ventas medidas venta por venta. Agenda tu diagnóstico de 20 minutos.";

export const metadata: Metadata = {
  metadataBase: new URL("https://backtwogrow.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "https://backtwogrow.com",
    locale: "es_CO",
    type: "website",
    siteName: "BACK2GROW",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#272927",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${redHat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
