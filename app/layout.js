import { Geist, Geist_Mono } from "next/font/google";
import "@/app/_styles/globals.css";
import Header from "./_components/Header";
import { Toaster } from "react-hot-toast";
import ToasterProvider from "./_components/ToasterProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template: "%s/ Crptodotcom",
    default: "Welcome/ Crptodotcom",
  },
  description: "Crypto is the Future, Invest Now",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0f] text-white">
        <ToasterProvider />
        <Header />

        <main>{children}</main>
      </body>
    </html>
  );
}
 