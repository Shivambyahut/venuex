import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { site } from '../data/site';
export const metadata = { title: `${site.brand} Events`, description: site.hero.text };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;800&family=Karla:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body><Header /><main>{children}</main><Footer /></body>
    </html>
  );
}
