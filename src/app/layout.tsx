import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans,Poppins } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AWFI Guided Project Lab — AI WorksForce Club',
  description:
    'A Practical Project Lab to Build Real Skills, Live Projects and Earning Opportunities — AI WorksForce Club.',
  openGraph: {
    title: 'AWFI Guided Project Lab — AI WorksForce Club',
    description:
      'A Practical Project Lab to Build Real Skills, Live Projects and Earning Opportunities — AI WorksForce Club.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-[#050b1a] text-white antialiased">
         <Header />
        {children}
          <Footer />
        </body>
    </html>
  );
}
