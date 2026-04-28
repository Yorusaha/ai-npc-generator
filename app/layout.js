import "./globals.css";

export const metadata = {
  title: "AI NPC Dialogue Generator",
  description: "Generate immersive NPC dialogues for your game using AI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
