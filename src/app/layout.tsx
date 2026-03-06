import AuroraBackground from "./components/AuroraBackground";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuroraBackground />
        <div className="noise"></div>

        {children}
      </body>
    </html>
  );
}