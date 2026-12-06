import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/layout/(Others)/Navbar/Navbar";
import { Footer } from "@/components/layout/(Others)/Footer";
import { FloatingWhatsAppButton } from "@/components/layout/floating-whatsapp-button";
import { env } from "@/lib/env";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: "Way2Dream | Clearer visa guidance",
  description: "Profile-first visa guidance, application preparation, and refusal recovery support for your next journey.",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn("h-full", "antialiased")}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
