export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        <nav style={{ padding: 20, background: "#eee" }}>
          My Navbar
        </nav>

        {children}

      </body>
    </html>
  );
}