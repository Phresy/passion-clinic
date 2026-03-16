import type { Metadata } from "next";
import "./globals.css";
import FloatingConcierge from "@/components/FloatingConcierge";

export const metadata: Metadata = {
  title: "Passion Clinic | Clinical Excellence",
  description: "Accra's Premier Private Health Centre in Madina. Specializing in Surgical, Maternal, and Infertility care.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased font-sans selection:bg-brand-teal selection:text-white">
        
        {/* Main Content Area */}
        {children}

       
        {/* Global Floating Bubble 
            The permanent WhatsApp link in the bottom-right corner 
        */}
        <FloatingConcierge />
        
      </body>
    </html>
  );
}