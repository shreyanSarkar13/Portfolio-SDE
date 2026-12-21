import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";

const league = localFont({
  src: "../../League_Gothic/LeagueGothic-Regular-VariableFont_wdth.ttf",
  variable: "--font-league",
  weight: "400",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});

export const metadata = { title: "Shreyan Sarkar | Software Developer" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${league.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
