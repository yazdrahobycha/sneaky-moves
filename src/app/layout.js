import {Geist, Geist_Mono} from "next/font/google";
import "./globals.css";
import {Toaster} from "@/components/ui/sonner";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata = {
    title: "Sneaky Moves",
    description: "Play the Game Where No One Can Trust Anyone",
};

export default function RootLayout({children}) {
    return (
        <html className="dark" lang="en">
        <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <main className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
            <div className="w-full max-w-sm">{children}</div>
        </main>
        <Toaster/>
        </body>
        </html>
    );
}
