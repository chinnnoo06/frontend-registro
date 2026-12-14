import { RouterProvider } from 'react-router';
import { ThemeProvider } from '@/components/dashboard/theme/ThemeProvider';
import { Toaster } from '@/components/dashboard/ui/shadcn/sonner';
import { router } from '@/routes/router';

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
      <Toaster position="bottom-right" />
    </ThemeProvider>
  );
}

export default App
