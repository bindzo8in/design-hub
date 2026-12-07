import {
  Geist,
  Geist_Mono,
  Stick_No_Bills,
  Orbitron,
  Nova_Oval,
  Eagle_Lake,
} from "next/font/google";

import "./globals.css";
import { Providers } from "./providers";
import MouseFollower from "@/components/ui/mouse-follower";
import FloatingChatbot from "@/components/ui/floating-chatbot";
import { StructuredData } from "@/components/seo/structured-data";
import { buildRootMetadata } from "@/lib/seo/metadata";
import { buildOrganizationSchema, buildWebsiteSchema } from "@/lib/seo/schema";
import { seoConfig } from "@/lib/seo/config";
import { GoogleTagManager } from '@next/third-parties/google'
import { env } from "@/env";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const stickNoBills = Stick_No_Bills({
  subsets: ["latin"],
  variable: "--font-stick-no-bills",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const novaOval = Nova_Oval({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-nova-oval",
});

const eagleLake = Eagle_Lake({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-eagle-lake",
});


export const metadata = buildRootMetadata();

export const viewport = {
  themeColor: seoConfig.themeColor,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${stickNoBills.variable} ${orbitron.variable} ${novaOval.variable} ${eagleLake.variable} antialiased`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <GoogleTagManager gtmId={env.NEXT_PUBLIC_GTM_ID} />
      <body className="flex flex-col" suppressHydrationWarning>
        <StructuredData
          id="organization-schema"
          schema={buildOrganizationSchema()}
        />
        <StructuredData id="website-schema" schema={buildWebsiteSchema()} />
        <Providers>{children}</Providers>
        <MouseFollower />
        <FloatingChatbot />
      </body>
    </html>
  );
}
