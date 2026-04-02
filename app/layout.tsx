```typescript
import { ClerkProvider } from '@clerk/nextjs';
import { ConvexClientProvider } from './convex-provider';
import { Sidebar } from '@/components/sidebar';
import './globals.css';

export const metadata = {
  title: 'Internal Ops Tool',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <ConvexClientProvider>
        <div className="flex h-screen">
          <Sidebar />
          <main className="flex-1 p-4">
            {children}
          </main>
        </div>
      </ConvexClientProvider>
    </ClerkProvider>
  );
}
```