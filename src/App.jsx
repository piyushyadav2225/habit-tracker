import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HabitProvider, useHabit } from './context/HabitContext';

const AuthPage = lazy(() => import('./pages/AuthPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const HabitDetail = lazy(() => import('./pages/HabitDetail'));

function ProtectedRoute({ children }) {
  const { user } = useHabit();
  return user ? children : <Navigate to="/" replace />;
}

function AppRoutes() {
  const { user } = useHabit();
  return (
    <Suspense fallback={<div className="loading-screen"><div className="loader">🌱</div></div>}>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <AuthPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/habit/:id" element={<ProtectedRoute><HabitDetail /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <HabitProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </HabitProvider>
  );
}
