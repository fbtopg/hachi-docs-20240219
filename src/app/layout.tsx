import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Hachi Documentation',
  description: 'Documentation for the Hachi project',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          <div className="flex min-h-screen">
            {/* Sidebar */}
            <div className="w-64 bg-gray-100 dark:bg-gray-800 p-4">
              <nav>
                <ul className="space-y-2">
                  <li><a href="/" className="block hover:text-blue-500">Overview</a></li>
                  <li><a href="/components" className="block hover:text-blue-500">Components</a></li>
                  <li><a href="/model-routing" className="block hover:text-blue-500">Model Routing</a></li>
                  <li><a href="/phase-chain" className="block hover:text-blue-500">Phase Chain</a></li>
                  <li><a href="/auto-retry" className="block hover:text-blue-500">Auto Retry</a></li>
                  <li><a href="/commands" className="block hover:text-blue-500">Commands</a></li>
                </ul>
              </nav>
            </div>
            {/* Main content */}
            <div className="flex-1 p-8">
              {children}
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}