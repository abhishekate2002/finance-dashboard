import './globals.css';

export const metadata = {
  title: 'Financial Dashboard',
  description: 'Wealth Elite Dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}