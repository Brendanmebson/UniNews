import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createAppTheme } from './styles/theme';
import { useAppStore } from './store/appStore';
import { useAuthStore } from './store/authStore';
import { Header } from './components/common/Header';
import { Home } from './pages/Home';
import { AnnouncementDetail } from './pages/AnnouncementDetail';
import { AdminPanel } from './pages/AdminPanel';
import { CreateAnnouncement } from './pages/CreateAnnouncement';
import { EditAnnouncement } from './pages/EditAnnouncement';
import { Forums } from './pages/Forums';
import { ForumDetail } from './pages/ForumDetail';
import { ChatBotPage } from './pages/ChatBotPage';
import { Login } from './pages/Login';
import { Profile } from './pages/Profile';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Admin Protected Route
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, user } = useAuthStore();
  
  if (!isAuthenticated || user?.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

function App() {
  const { theme } = useAppStore();
  const appTheme = createAppTheme(theme);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={appTheme}>
        <CssBaseline />
        <BrowserRouter>
          <Header />
          <Routes>
            {/* Redirect root to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/login" element={<Login />} />
            <Route path="/home" element={<Home />} />

            <Route path="/announcements/:id" element={<AnnouncementDetail />} />
            <Route path="/forums" element={<Forums />} />
            <Route path="/forums/:id" element={<ForumDetail />} />
            <Route path="/chatbot" element={<ChatBotPage />} />
            <Route path="/profile" element={<Profile />} />
            
            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminPanel />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/create"
              element={
                <ProtectedRoute>
                  <CreateAnnouncement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/edit/:id"
              element={
                <ProtectedRoute>
                  <EditAnnouncement />
                </ProtectedRoute>
              }
            />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
