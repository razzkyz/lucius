import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthContext';
import { router } from './routes';
import { Toaster } from 'sonner';
import LoadingScreen from './components/LoadingScreen';

// Setup TanStack Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    // Show loading screen on initial page load
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {isInitialLoad && <LoadingScreen />}
        <RouterProvider router={router} />
        <Toaster 
          position="top-right" 
          richColors 
          theme="light"
          toastOptions={{
            classNames: {
              toast: 'bg-white border border-gray-200 shadow-lg rounded-sm',
              description: 'text-gray-600 text-sm',
              actionButton: 'bg-black text-white hover:bg-gray-900 px-3 py-1.5 text-sm font-semibold tracking-wider',
              cancelButton: 'bg-gray-100 text-black hover:bg-gray-200 px-3 py-1.5 text-sm',
              success: 'border-green-200 bg-white',
              error: 'border-red-200 bg-white',
              info: 'border-blue-200 bg-white',
              warning: 'border-yellow-200 bg-white',
            },
          }}
        />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
