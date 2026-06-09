import type {
  AdminUser,
  AdminStats,
  AdminRevenueData,
  SystemLog,
  PendingContent,
  KYCSubmission,
  CMSContent,
  Category,
  PlatformUser,
  AdminTransaction,
  PayoutRequest,
  SalesTrend,
  TopInstructor,
  TopCourseReport,
  PlatformSettings,
  AdminRole,
} from '../types/admin';

// ========== Admin User ==========
export const currentAdmin: AdminUser = {
  id: 'admin1',
  name: 'Oliver Anderson',
  email: 'oliver.anderson@katalearn.com',
  role: 'admin',
  photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
  isSuperAdmin: true,
  lastLogin: '2026-06-09T06:30:00Z',
  createdAt: '2025-01-15',
};

// ========== Dashboard Stats ==========
export const adminStats: AdminStats = {
  pendingContent: 12,
  pendingPayouts: 5,
  revenue24h: 4850000,
  newUsers: 47,
  pendingContentChange: 3,
  pendingPayoutsChange: -1,
  revenueChange: 15.4,
  newUsersChange: 8.2,
};

// ========== Revenue Data ==========
export const adminRevenueData7d: AdminRevenueData[] = [
  { date: '3 Jun', revenue: 3200000, transactions: 12 },
  { date: '4 Jun', revenue: 4100000, transactions: 15 },
  { date: '5 Jun', revenue: 2800000, transactions: 10 },
  { date: '6 Jun', revenue: 5200000, transactions: 19 },
  { date: '7 Jun', revenue: 3900000, transactions: 14 },
  { date: '8 Jun', revenue: 6100000, transactions: 22 },
  { date: '9 Jun', revenue: 4850000, transactions: 18 },
];

export const adminRevenueData30d: AdminRevenueData[] = [
  { date: '11 Mei', revenue: 2900000, transactions: 11 },
  { date: '14 Mei', revenue: 3400000, transactions: 13 },
  { date: '17 Mei', revenue: 4700000, transactions: 17 },
  { date: '20 Mei', revenue: 3100000, transactions: 12 },
  { date: '23 Mei', revenue: 5500000, transactions: 20 },
  { date: '26 Mei', revenue: 4200000, transactions: 16 },
  { date: '29 Mei', revenue: 3800000, transactions: 14 },
  { date: '1 Jun', revenue: 4600000, transactions: 17 },
  { date: '4 Jun', revenue: 4100000, transactions: 15 },
  { date: '7 Jun', revenue: 3900000, transactions: 14 },
  { date: '9 Jun', revenue: 4850000, transactions: 18 },
];

export const adminRevenueData90d: AdminRevenueData[] = [
  { date: 'Mar W1', revenue: 15200000, transactions: 56 },
  { date: 'Mar W2', revenue: 18700000, transactions: 69 },
  { date: 'Mar W3', revenue: 16400000, transactions: 61 },
  { date: 'Mar W4', revenue: 21300000, transactions: 78 },
  { date: 'Apr W1', revenue: 19800000, transactions: 73 },
  { date: 'Apr W2', revenue: 22100000, transactions: 81 },
  { date: 'Apr W3', revenue: 17600000, transactions: 65 },
  { date: 'Apr W4', revenue: 24500000, transactions: 90 },
  { date: 'Mei W1', revenue: 20300000, transactions: 75 },
  { date: 'Mei W2', revenue: 23800000, transactions: 88 },
  { date: 'Mei W3', revenue: 19100000, transactions: 70 },
  { date: 'Mei W4', revenue: 25200000, transactions: 93 },
  { date: 'Jun W1', revenue: 22400000, transactions: 82 },
];

// ========== System Logs ==========
export const systemLogs: SystemLog[] = [
  { id: 'log1', message: 'Kurt submitted an article "React Hooks Advanced Guide"', type: 'content', timestamp: '2026-06-09T06:45:00Z', relativeTime: '15 menit lalu' },
  { id: 'log2', message: 'Liam purchased course "Web Development Fundamentals"', type: 'transaction', timestamp: '2026-06-09T06:30:00Z', relativeTime: '30 menit lalu' },
  { id: 'log3', message: 'Siti Nurhaliza requested payout of Rp 2.500.000', type: 'transaction', timestamp: '2026-06-09T05:15:00Z', relativeTime: '1 jam lalu' },
  { id: 'log4', message: 'New instructor registration: Ahmad Wijaya (KYC pending)', type: 'user', timestamp: '2026-06-09T04:00:00Z', relativeTime: '2 jam lalu' },
  { id: 'log5', message: 'System backup completed successfully', type: 'system', timestamp: '2026-06-09T03:00:00Z', relativeTime: '3 jam lalu' },
];

// ========== Pending Content ==========
export const pendingContents: PendingContent[] = [
  {
    id: 'pc1', type: 'article', title: 'React Hooks Advanced Guide', author: 'Kurt Cobain', authorId: 'u2',
    authorPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    submittedAt: '2026-06-08', status: 'pending',
    description: 'Panduan lengkap tentang penggunaan React Hooks termasuk custom hooks, useCallback, useMemo, dan pattern terbaik untuk aplikasi berskala besar.',
    category: 'Teknologi', thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
  },
  {
    id: 'pc2', type: 'course', title: 'Machine Learning with TensorFlow', author: 'Ahmad Wijaya', authorId: 'u4',
    authorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    submittedAt: '2026-06-07', status: 'pending',
    description: 'Kursus komprehensif tentang machine learning menggunakan TensorFlow dan Keras, dari konsep dasar hingga deployment model.',
    category: 'Teknologi', thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop',
  },
  {
    id: 'pc3', type: 'article', title: 'Digital Marketing Trends 2026', author: 'Siti Nurhaliza', authorId: 'u3',
    authorPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    submittedAt: '2026-06-07', status: 'pending',
    description: 'Eksplorasi tren digital marketing terbaru termasuk AI-driven marketing, voice search optimization, dan personalized content.',
    category: 'Marketing', thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
  },
  {
    id: 'pc4', type: 'course', title: 'UI/UX Design System', author: 'Rina Kusuma', authorId: 'u5',
    authorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    submittedAt: '2026-06-06', status: 'pending',
    description: 'Pelajari cara membangun design system yang scalable dan konsisten untuk produk digital.',
    category: 'Desain', thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
  },
  {
    id: 'pc5', type: 'article', title: 'Leadership dalam Era Digital', author: 'Dedi Kurniawan', authorId: 'u6',
    authorPhoto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face',
    submittedAt: '2026-06-09', status: 'approved',
    description: 'Bagaimana menjadi pemimpin yang efektif di era transformasi digital.',
    category: 'Bisnis', thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
  },
  {
    id: 'pc6', type: 'course', title: 'Advanced CSS Techniques', author: 'Lina Marlina', authorId: 'u7',
    authorPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face',
    submittedAt: '2026-06-05', status: 'rejected',
    description: 'Teknik CSS tingkat lanjut termasuk Grid, Flexbox, animations, dan CSS custom properties.',
    category: 'Teknologi', thumbnail: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=400&h=250&fit=crop',
    rejectionReason: 'Konten terlalu mirip dengan kursus yang sudah ada. Mohon tambahkan materi unik dan studi kasus.',
  },
];

// ========== KYC Submissions ==========
export const kycSubmissions: KYCSubmission[] = [
  {
    id: 'kyc1', instructorId: 'u4', instructorName: 'Ahmad Wijaya',
    instructorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    nik: '3201234567890001', address: 'Jl. Sudirman No. 45, Jakarta Pusat, DKI Jakarta',
    ktpImageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop',
    selfieKtpUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop',
    submittedAt: '2026-06-08', status: 'pending',
  },
  {
    id: 'kyc2', instructorId: 'u5', instructorName: 'Rina Kusuma',
    instructorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    nik: '3201234567890002', address: 'Jl. Gatot Subroto No. 12, Bandung, Jawa Barat',
    ktpImageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop',
    selfieKtpUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=400&fit=crop',
    submittedAt: '2026-06-07', status: 'pending',
  },
  {
    id: 'kyc3', instructorId: 'u2', instructorName: 'Kurt Cobain',
    instructorPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    nik: '3201234567890003', address: 'Jl. Merdeka No. 78, Surabaya, Jawa Timur',
    ktpImageUrl: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop',
    selfieKtpUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=400&fit=crop',
    submittedAt: '2026-06-01', status: 'verified',
  },
];

// ========== CMS Content ==========
export const cmsContents: CMSContent[] = [
  { id: 'cms1', title: 'Web Development Fundamentals', type: 'course', author: 'Budi Santoso', authorId: 'u2', status: 'live', category: 'Teknologi', publishedAt: '2025-10-15', views: 12500, featured: true },
  { id: 'cms2', title: 'Digital Marketing Mastery', type: 'course', author: 'Siti Nurhaliza', authorId: 'u3', status: 'live', category: 'Marketing', publishedAt: '2025-11-01', views: 8900, featured: false },
  { id: 'cms3', title: 'Data Science dengan Python', type: 'course', author: 'Ahmad Wijaya', authorId: 'u4', status: 'live', category: 'Teknologi', publishedAt: '2025-09-20', views: 21000, featured: true },
  { id: 'cms4', title: '10 Tips Belajar Efektif', type: 'article', author: 'Dr. Andi Wijaya', authorId: 'u4', status: 'live', category: 'Teknologi', publishedAt: '2026-06-07', views: 3400, featured: false },
  { id: 'cms5', title: 'Panduan Digital Marketing 2024', type: 'article', author: 'Budi Santoso', authorId: 'u2', status: 'live', category: 'Marketing', publishedAt: '2026-06-04', views: 2100, featured: false },
  { id: 'cms6', title: 'Machine Learning for Beginners', type: 'course', author: 'Ahmad Wijaya', authorId: 'u4', status: 'draft', category: 'Teknologi', publishedAt: '-', views: 0, featured: false },
  { id: 'cms7', title: 'Advanced CSS Techniques', type: 'course', author: 'Lina Marlina', authorId: 'u7', status: 'rejected', category: 'Teknologi', publishedAt: '-', views: 0, featured: false },
  { id: 'cms8', title: 'Mengenal Machine Learning', type: 'article', author: 'Ahmad Wijaya', authorId: 'u4', status: 'live', category: 'Teknologi', publishedAt: '2026-05-25', views: 5600, featured: true },
  { id: 'cms9', title: 'UI/UX Design Principles', type: 'course', author: 'Rina Kusuma', authorId: 'u5', status: 'live', category: 'Desain', publishedAt: '2025-08-10', views: 15800, featured: false },
  { id: 'cms10', title: 'Business Strategy & Management', type: 'course', author: 'Dedi Kurniawan', authorId: 'u6', status: 'live', category: 'Bisnis', publishedAt: '2025-12-05', views: 7200, featured: false },
];

// ========== Categories ==========
export const categoriesData: Category[] = [
  { id: 'cat1', name: 'Teknologi', slug: 'teknologi', courseCount: 24, createdAt: '2025-01-01' },
  { id: 'cat2', name: 'Marketing', slug: 'marketing', courseCount: 12, createdAt: '2025-01-01' },
  { id: 'cat3', name: 'Desain', slug: 'desain', courseCount: 8, createdAt: '2025-01-01' },
  { id: 'cat4', name: 'Bisnis', slug: 'bisnis', courseCount: 15, createdAt: '2025-01-15' },
  { id: 'cat5', name: 'Pengembangan Diri', slug: 'pengembangan-diri', courseCount: 6, createdAt: '2025-02-01' },
  { id: 'cat6', name: 'Fotografi', slug: 'fotografi', courseCount: 3, createdAt: '2025-03-10' },
];

// ========== Platform Users ==========
export const platformUsers: PlatformUser[] = [
  { id: 'u1', name: 'Liam Gallagher', email: 'liam.gallagher@email.com', role: 'student', photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-06-15', lastActive: '2026-06-09', totalTransactions: 5, totalSpent: 1450000, coursesCount: 3 },
  { id: 'u2', name: 'Kurt Cobain', email: 'kurt.cobain@email.com', role: 'instructor', photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-03-20', lastActive: '2026-06-09', kycStatus: 'verified', coursesCount: 5 },
  { id: 'u3', name: 'Siti Nurhaliza', email: 'siti.nurhaliza@email.com', role: 'instructor', photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-04-10', lastActive: '2026-06-08', kycStatus: 'verified', coursesCount: 3 },
  { id: 'u4', name: 'Ahmad Wijaya', email: 'ahmad.wijaya@email.com', role: 'instructor', photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-05-01', lastActive: '2026-06-09', kycStatus: 'pending', coursesCount: 4 },
  { id: 'u5', name: 'Rina Kusuma', email: 'rina.kusuma@email.com', role: 'instructor', photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-07-22', lastActive: '2026-06-07', kycStatus: 'pending', coursesCount: 2 },
  { id: 'u6', name: 'Dedi Kurniawan', email: 'dedi.kurniawan@email.com', role: 'instructor', photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-08-15', lastActive: '2026-06-06', kycStatus: 'verified', coursesCount: 1 },
  { id: 'u7', name: 'Lina Marlina', email: 'lina.marlina@email.com', role: 'instructor', photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face', status: 'deactivated', joinDate: '2025-09-01', lastActive: '2026-05-15', kycStatus: 'rejected', coursesCount: 1 },
  { id: 'u8', name: 'Budi Pratama', email: 'budi.pratama@email.com', role: 'student', photoUrl: 'https://images.unsplash.com/photo-1599566150163-29194dcabd9c?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-10-05', lastActive: '2026-06-08', totalTransactions: 2, totalSpent: 648000, coursesCount: 2 },
  { id: 'u9', name: 'Maya Sari', email: 'maya.sari@email.com', role: 'student', photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-11-20', lastActive: '2026-06-09', totalTransactions: 3, totalSpent: 977000, coursesCount: 3 },
  { id: 'u10', name: 'Reza Fahmi', email: 'reza.fahmi@email.com', role: 'student', photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&crop=face', status: 'deactivated', joinDate: '2025-12-01', lastActive: '2026-04-10', totalTransactions: 1, totalSpent: 299000, coursesCount: 1 },
  { id: 'admin1', name: 'Oliver Anderson', email: 'oliver.anderson@katalearn.com', role: 'admin', photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face', status: 'active', joinDate: '2025-01-15', lastActive: '2026-06-09' },
];

// ========== Admin Transactions ==========
export const adminTransactions: AdminTransaction[] = [
  { id: 'at1', date: '2026-06-09', studentName: 'Liam Gallagher', studentId: 'u1', itemTitle: 'Web Development Fundamentals', itemType: 'course', instructorName: 'Budi Santoso', instructorId: 'u2', amount: 299000, status: 'success', paymentMethod: 'VA - BCA' },
  { id: 'at2', date: '2026-06-09', studentName: 'Maya Sari', studentId: 'u9', itemTitle: 'Digital Marketing Mastery', itemType: 'course', instructorName: 'Siti Nurhaliza', instructorId: 'u3', amount: 349000, status: 'success', paymentMethod: 'E-Wallet - GoPay' },
  { id: 'at3', date: '2026-06-08', studentName: 'Budi Pratama', studentId: 'u8', itemTitle: 'Data Science dengan Python', itemType: 'course', instructorName: 'Ahmad Wijaya', instructorId: 'u4', amount: 399000, status: 'success', paymentMethod: 'VA - Mandiri' },
  { id: 'at4', date: '2026-06-08', studentName: 'Liam Gallagher', studentId: 'u1', itemTitle: 'UI/UX Design Principles', itemType: 'course', instructorName: 'Rina Kusuma', instructorId: 'u5', amount: 329000, status: 'refunded', paymentMethod: 'Credit Card - Visa' },
  { id: 'at5', date: '2026-06-07', studentName: 'Maya Sari', studentId: 'u9', itemTitle: 'Business Strategy & Management', itemType: 'course', instructorName: 'Dedi Kurniawan', instructorId: 'u6', amount: 279000, status: 'success', paymentMethod: 'VA - BNI' },
  { id: 'at6', date: '2026-06-07', studentName: 'Reza Fahmi', studentId: 'u10', itemTitle: 'Mobile App Development', itemType: 'course', instructorName: 'Lina Marlina', instructorId: 'u7', amount: 379000, status: 'success', paymentMethod: 'E-Wallet - OVO' },
  { id: 'at7', date: '2026-06-06', studentName: 'Budi Pratama', studentId: 'u8', itemTitle: 'Web Development Fundamentals', itemType: 'course', instructorName: 'Budi Santoso', instructorId: 'u2', amount: 299000, status: 'success', paymentMethod: 'VA - BCA' },
  { id: 'at8', date: '2026-06-05', studentName: 'Maya Sari', studentId: 'u9', itemTitle: 'UI/UX Design Principles', itemType: 'course', instructorName: 'Rina Kusuma', instructorId: 'u5', amount: 329000, status: 'pending', paymentMethod: 'VA - Mandiri' },
];

// ========== Payout Requests ==========
export const payoutRequests: PayoutRequest[] = [
  { id: 'po1', instructorId: 'u2', instructorName: 'Kurt Cobain', instructorPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', bankName: 'BCA', accountNumber: '****4521', amount: 3500000, requestedAt: '2026-06-08', status: 'pending' },
  { id: 'po2', instructorId: 'u3', instructorName: 'Siti Nurhaliza', instructorPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face', bankName: 'Mandiri', accountNumber: '****7832', amount: 2500000, requestedAt: '2026-06-07', status: 'pending' },
  { id: 'po3', instructorId: 'u4', instructorName: 'Ahmad Wijaya', instructorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', bankName: 'BNI', accountNumber: '****1290', amount: 1800000, requestedAt: '2026-06-06', status: 'pending' },
  { id: 'po4', instructorId: 'u5', instructorName: 'Rina Kusuma', instructorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face', bankName: 'BRI', accountNumber: '****5678', amount: 1200000, requestedAt: '2026-06-05', status: 'paid' },
  { id: 'po5', instructorId: 'u6', instructorName: 'Dedi Kurniawan', instructorPhoto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face', bankName: 'BCA', accountNumber: '****9012', amount: 950000, requestedAt: '2026-06-04', status: 'rejected', rejectionReason: 'KYC belum terverifikasi. Mohon lengkapi verifikasi identitas terlebih dahulu.' },
];

// ========== Reports Data ==========
export const salesTrends: SalesTrend[] = [
  { month: 'Jan', sales: 145, revenue: 42500000 },
  { month: 'Feb', sales: 168, revenue: 49200000 },
  { month: 'Mar', sales: 192, revenue: 56100000 },
  { month: 'Apr', sales: 210, revenue: 61500000 },
  { month: 'Mei', sales: 235, revenue: 68800000 },
  { month: 'Jun', sales: 182, revenue: 53200000 },
];

export const topInstructors: TopInstructor[] = [
  { id: 'u2', name: 'Kurt Cobain', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', totalSales: 342, totalRevenue: 98500000, rating: 4.8, coursesCount: 5 },
  { id: 'u3', name: 'Siti Nurhaliza', photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face', totalSales: 280, totalRevenue: 82400000, rating: 4.9, coursesCount: 3 },
  { id: 'u4', name: 'Ahmad Wijaya', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', totalSales: 255, totalRevenue: 74600000, rating: 4.7, coursesCount: 4 },
  { id: 'u5', name: 'Rina Kusuma', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face', totalSales: 198, totalRevenue: 58200000, rating: 4.9, coursesCount: 2 },
  { id: 'u6', name: 'Dedi Kurniawan', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face', totalSales: 150, totalRevenue: 44000000, rating: 4.6, coursesCount: 1 },
];

export const topCoursesReport: TopCourseReport[] = [
  { id: 'c1', title: 'Web Development Fundamentals', instructorName: 'Budi Santoso', sales: 1250, revenue: 373750000, rating: 4.8 },
  { id: 'c3', title: 'Data Science dengan Python', instructorName: 'Ahmad Wijaya', sales: 2100, revenue: 837900000, rating: 4.7 },
  { id: 'c2', title: 'Digital Marketing Mastery', instructorName: 'Siti Nurhaliza', sales: 890, revenue: 310610000, rating: 4.9 },
  { id: 'c4', title: 'UI/UX Design Principles', instructorName: 'Rina Kusuma', sales: 1580, revenue: 520020000, rating: 4.9 },
  { id: 'c6', title: 'Mobile App Development', instructorName: 'Lina Marlina', sales: 950, revenue: 360050000, rating: 4.8 },
  { id: 'c5', title: 'Business Strategy & Management', instructorName: 'Dedi Kurniawan', sales: 720, revenue: 200880000, rating: 4.6 },
  { id: 'c7', title: 'JavaScript Modern ES6+', instructorName: 'Ahmad Fauzi', sales: 1200, revenue: 298800000, rating: 4.7 },
  { id: 'c8', title: 'React Native Complete', instructorName: 'Kurt Cobain', sales: 680, revenue: 258040000, rating: 4.8 },
  { id: 'c9', title: 'Graphic Design Masterclass', instructorName: 'Rina Kusuma', sales: 520, revenue: 171080000, rating: 4.5 },
  { id: 'c10', title: 'Public Speaking Mastery', instructorName: 'Dedi Kurniawan', sales: 410, revenue: 114390000, rating: 4.4 },
];

// ========== Platform Settings ==========
export const defaultPlatformSettings: PlatformSettings = {
  platformFeePercent: 15,
  minimumPayout: 100000,
  apiKeyStripe: 'sk_live_***************************XXXX',
  apiKeyMidtrans: 'SB-Mid-server-*****************YYYY',
  maintenanceMode: false,
};

// ========== Admin Roles ==========
export const adminRoles: AdminRole[] = [
  { id: 'admin1', name: 'Oliver Anderson', email: 'oliver.anderson@katalearn.com', photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face', role: 'super_admin', permissions: ['all'], createdAt: '2025-01-15', lastLogin: '2026-06-09' },
  { id: 'admin2', name: 'Sarah Johnson', email: 'sarah.johnson@katalearn.com', photoUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=80&h=80&fit=crop&crop=face', role: 'admin', permissions: ['moderation', 'content', 'users'], createdAt: '2025-03-01', lastLogin: '2026-06-08' },
  { id: 'admin3', name: 'David Kim', email: 'david.kim@katalearn.com', photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&h=80&fit=crop&crop=face', role: 'admin', permissions: ['financials', 'reports'], createdAt: '2025-06-15', lastLogin: '2026-06-07' },
];
