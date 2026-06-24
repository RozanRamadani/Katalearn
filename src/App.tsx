import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { CourseProgressProvider } from './contexts/CourseProgressContext';

// Auth
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import SplashScreen from './pages/auth/SplashScreen';

// Student
import StudentDashboard from './pages/student/StudentDashboard';
import KatalogKursus from './pages/student/KatalogKursus';
import DetailKursus from './pages/student/DetailKursus';
import ArtikelList from './pages/student/ArtikelList';
import DetailArtikel from './pages/student/DetailArtikel';
import Keranjang from './pages/student/Keranjang';
import Pembayaran from './pages/student/Pembayaran';
import PembayaranSukses from './pages/student/PembayaranSukses';
import KursusSaya from './pages/student/KursusSaya';
import MateriKursus from './pages/student/MateriKursus';
import QuizPage from './pages/student/QuizPage';
import Sertifikat from './pages/student/Sertifikat';
import CertificateViewer from './pages/student/CertificateViewer';
import Profil from './pages/student/Profil';
import Pengaturan from './pages/student/Pengaturan';
import RiwayatTransaksi from './pages/student/RiwayatTransaksi';

// Instructor
import InstructorDashboard from './pages/instructor/InstructorDashboard';
import KontenManagement from './pages/instructor/KontenManagement';
import CreateKursus from './pages/instructor/CreateKursus';
import Pendapatan from './pages/instructor/Pendapatan';
import KelolaKupon from './pages/instructor/KelolaKupon';
import Notifikasi from './pages/instructor/Notifikasi';
import InstructorProfil from './pages/instructor/InstructorProfil';
import TanyaJawab from './pages/instructor/TanyaJawab';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import ContentModeration from './pages/admin/ContentModeration';
import InstructorKYC from './pages/admin/InstructorKYC';
import ManageContent from './pages/admin/ManageContent';
import CategoryManagement from './pages/admin/CategoryManagement';
import UserManagement from './pages/admin/UserManagement';
import TransactionLog from './pages/admin/TransactionLog';
import PayoutRequests from './pages/admin/PayoutRequests';
import Reports from './pages/admin/Reports';
import PlatformSettings from './pages/admin/PlatformSettings';

// Navigation
import StudentBottomNav from './components/navigation/StudentBottomNav';
import InstructorBottomNav from './components/navigation/InstructorBottomNav';
import AdminSidebar from './components/navigation/AdminSidebar';
import AdminHeader from './components/navigation/AdminHeader';

const StudentLayout: React.FC = () => (
  <div className="relative min-h-screen">
    <StudentBottomNav />
    <div className="lg:ml-[260px]">
      <div className="max-w-6xl mx-auto">
        <Outlet />
      </div>
    </div>
  </div>
);

const InstructorLayout: React.FC = () => (
  <div className="relative min-h-screen">
    <InstructorBottomNav />
    <div className="lg:ml-[260px]">
      <div className="max-w-6xl mx-auto">
        <Outlet />
      </div>
    </div>
  </div>
);

const AdminLayout: React.FC = () => (
  <div className="relative min-h-screen bg-surface">
    <AdminSidebar />
    <div className="lg:ml-[260px] min-h-screen flex flex-col">
      <AdminHeader />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  </div>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      {/* Auth */}
      <Route path="/splash" element={isAuthenticated ? <SplashScreen /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={isAuthenticated ? <Navigate to="/splash" replace /> : <LoginPage />} />
      <Route path="/register" element={isAuthenticated ? <Navigate to="/splash" replace /> : <RegisterPage />} />

      {/* Student with BottomNav */}
      <Route path="/student" element={<ProtectedRoute><StudentLayout /></ProtectedRoute>}>
        <Route index element={<StudentDashboard />} />
        <Route path="katalog" element={<KatalogKursus />} />
        <Route path="kursus-saya" element={<KursusSaya />} />
        <Route path="artikel" element={<ArtikelList />} />
        <Route path="profil" element={<Profil />} />
        <Route path="pengaturan" element={<Pengaturan />} />
        <Route path="riwayat" element={<RiwayatTransaksi />} />
        <Route path="sertifikat" element={<Sertifikat />} />
      </Route>

      {/* Student without BottomNav */}
      <Route path="/student/kursus/:id" element={<ProtectedRoute><DetailKursus /></ProtectedRoute>} />
      <Route path="/student/artikel/:id" element={<ProtectedRoute><DetailArtikel /></ProtectedRoute>} />
      <Route path="/student/keranjang" element={<ProtectedRoute><Keranjang /></ProtectedRoute>} />
      <Route path="/student/pembayaran" element={<ProtectedRoute><Pembayaran /></ProtectedRoute>} />
      <Route path="/student/pembayaran-sukses" element={<ProtectedRoute><PembayaranSukses /></ProtectedRoute>} />
      <Route path="/student/materi/:courseId" element={<ProtectedRoute><MateriKursus /></ProtectedRoute>} />
      <Route path="/student/materi/:courseId/:moduleId" element={<ProtectedRoute><MateriKursus /></ProtectedRoute>} />
      <Route path="/student/quiz/:courseId/:moduleId" element={<ProtectedRoute><QuizPage /></ProtectedRoute>} />
      <Route path="/student/sertifikat/:id" element={<ProtectedRoute><CertificateViewer /></ProtectedRoute>} />
      <Route path="/student/notifikasi" element={<ProtectedRoute><Notifikasi /></ProtectedRoute>} />

      {/* Instructor with BottomNav */}
      <Route path="/instructor" element={<ProtectedRoute><InstructorLayout /></ProtectedRoute>}>
        <Route index element={<InstructorDashboard />} />
        <Route path="konten" element={<KontenManagement />} />
        <Route path="pendapatan" element={<Pendapatan />} />
        <Route path="profil" element={<InstructorProfil />} />
      </Route>

      {/* Instructor without BottomNav */}
      <Route path="/instructor/konten/kursus/buat" element={<ProtectedRoute><CreateKursus /></ProtectedRoute>} />
      <Route path="/instructor/konten/kursus/edit/:id" element={<ProtectedRoute><CreateKursus /></ProtectedRoute>} />
      <Route path="/instructor/konten/artikel/buat" element={<ProtectedRoute><CreateKursus /></ProtectedRoute>} />
      <Route path="/instructor/kupon" element={<ProtectedRoute><KelolaKupon /></ProtectedRoute>} />
      <Route path="/instructor/qna" element={<ProtectedRoute><TanyaJawab /></ProtectedRoute>} />
      <Route path="/instructor/notifikasi" element={<ProtectedRoute><Notifikasi /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="moderation/content" element={<ContentModeration />} />
        <Route path="moderation/kyc" element={<InstructorKYC />} />
        <Route path="content/manage" element={<ManageContent />} />
        <Route path="content/categories" element={<CategoryManagement />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="financials/transactions" element={<TransactionLog />} />
        <Route path="financials/payouts" element={<PayoutRequests />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<PlatformSettings />} />
      </Route>

      {/* Default */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <CourseProgressProvider>
            <AppRoutes />
          </CourseProgressProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
