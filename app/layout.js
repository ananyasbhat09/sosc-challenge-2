import "./globals.css";

export const metadata = {
  title: "OpenStart — Open Source Contribution Guide",
  description:
    "A beginner-friendly guide to open source. Check any public GitHub repository for README, CONTRIBUTING, LICENSE, and good first issues.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
