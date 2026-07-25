import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tokyo Japanese Language & Culture Institute | Sialkot",
  description: "Learn Japanese, understand Japanese cultural values, prepare for JLPT, and get expert study-in-Japan consultancy at Sialkot's premier institute.",
  icons: {
    icon: "/logo/tokyo_japneese_language_and_culture_institute_logo.png",
    apple: "/logo/tokyo_japneese_language_and_culture_institute_logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable} antialiased`}>
      <body className="min-h-screen bg-white text-tokyo-navy">
        {children}
      </body>
    </html>
  );
}

