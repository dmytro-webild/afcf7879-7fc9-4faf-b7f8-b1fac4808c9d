import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'Elegantia Romana | Alta Sartoria Artigianale a Roma',
  description: 'Elegantia Romana realizza capi su misura di lusso. Scopri l\'arte della sartoria italiana: camicie, abiti uomo e donna, abiti da matrimonio esclusivi.',
  openGraph: {
    "title": "Elegantia Romana | Alta Sartoria Artigianale a Roma",
    "description": "Elegantia Romana realizza capi su misura di lusso. Scopri l'arte della sartoria italiana.",
    "siteName": "Elegantia Romana"
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
