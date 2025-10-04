import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/context/AuthProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "ViralPrompts.in",
  description: "The World's Source for Trending AI Prompts",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Wrap everything inside the AuthProvider */}
        <AuthProvider>
          {/* Your Navbar can now contain the LoginButton */}
          <Navbar />
          <main>{children}</main>
          {/* You can add a Footer here */}

          <Footer/>

        </AuthProvider>
      </body>
    </html>
  );
}
