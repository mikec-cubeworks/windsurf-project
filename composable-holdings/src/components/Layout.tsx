import { ReactNode } from 'react';
import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

export default function Layout({ 
  children, 
  title = 'Composable Holdings',
  description = 'Building foundational platforms for model-driven enterprise systems',
  className = ''
}: LayoutProps) {
  return (
    <div className={`min-h-screen flex flex-col bg-carbon ${className}`}>
      <Head>
        <title>{title} | Composable Holdings</title>
        <meta name="description" content={description} />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Header />
      
      <main className="flex-grow">
        {children}
      </main>
      
      <Footer />
    </div>
  );
}
