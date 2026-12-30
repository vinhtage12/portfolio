'use client';

import './globals.css';

interface IGlobalErrorProps {
  reset: () => void;
}

// Also covers the layout, which needs Supabase; translations are not loaded here.
const GlobalError = ({ reset }: IGlobalErrorProps) => {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="text-muted-foreground">Trang đang gặp sự cố.</p>
        <button
          type="button"
          onClick={reset}
          className="rounded-full bg-primary px-6 py-2 text-primary-foreground"
        >
          Try again
        </button>
      </body>
    </html>
  );
};

export default GlobalError;
