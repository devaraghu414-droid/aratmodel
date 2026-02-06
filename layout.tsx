import type { Metadata } from "next";
import "./globals.css";
import { ChatbotWidget } from "@/components/chatbot/chatbot-widget";

export const metadata: Metadata = {
  title: "Xyntriq ARAT - AI Readiness Assessment",
  description: "Assess your data readiness for AI initiatives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="antialiased font-sans text-slate-900 bg-white"
      >
        {children}
        <ChatbotWidget />
      </body>
    </html>
  );
}
