import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body style={{minHeight: '100vh', background: '#f9fafb'}}>
        {children}
      </body>
    </html>
  );
}