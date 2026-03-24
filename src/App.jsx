import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './components/Auth/AuthContext';
import { ThemeProvider } from './components/Layout/ThemeProvider';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Login from './pages/Login';
import GuruDashboard from './pages/GuruDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Layout from './components/Layout/Layout';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route element={<ProtectedRoute allowedRoles={['guru']} />}>
            <Route path="/guru/*" element={<Layout><GuruDashboard /></Layout>} />
          </Route>
          
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/*" element={<Layout><AdminDashboard /></Layout>} />
          </Route>
          
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;