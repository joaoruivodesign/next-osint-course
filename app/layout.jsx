export const metadata = {
  title: "OSINT for Beginners",
  description: "Course notes for tracing where a photo came from, using public tools and clear ethics.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
