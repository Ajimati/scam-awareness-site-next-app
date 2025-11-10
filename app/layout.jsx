export const metadata = {
  title: "Romance Scam Awareness",
  description: "Scammers borrow photos of real people. A quick reverse face search is one of the cheapest checks you can make.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ font: "16px/1.6 system-ui, sans-serif" }}>{children}</body>
    </html>
  );
}
