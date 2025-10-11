import type { Metadata } from "next";
import { Alexandria } from "next/font/google";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/dropzone/styles.css";
import "@mantine/carousel/styles.css";
import "./globals.css";
import { ColorSchemeScript } from "@mantine/core";
import { Provider } from "./provider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const alexandriaSans = Alexandria({
  variable: "--font-alexandria-sans",
  subsets: ["latin"],
});

const alexandriaMono = Alexandria({
  variable: "--font-alexandria-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FMP - FAMILY MEDICAL PRACTICE",
  description:
    "Your health, our priority. Comprehensive family medical services for all ages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <ColorSchemeScript />
      </head>
      <body
        className={`${alexandriaSans.variable} ${alexandriaMono.variable} antialiased font-sans  bg-white min-h-screen`}
      >
        <Provider>
          <Header />
          {children}
          <Footer />
        </Provider>
      </body>
    </html>
  );
}
