import type { Course, Article, Transaction, QuizQuestion, User, Activity, RevenueData, TopCourse, Coupon, Notification, PayoutHistory } from '../types';

export const currentStudent: User = {
  id: 'u1',
  name: 'Liam Gallagher',
  email: 'liam.gallagher@email.com',
  role: 'student',
  photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
};

export const currentInstructor: User = {
  id: 'u2',
  name: 'Kurt Cobain',
  email: 'kurt.cobain@email.com',
  role: 'instructor',
  photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  kycStatus: 'not_started',
};

export const courses: Course[] = [
  {
    id: 'c1',
    instructorId: 'u2',
    instructorName: 'Budi Santoso',
    instructorPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    title: 'Web Development Fundamentals',
    description: 'Pelajari React dan TypeScript dari dasar hingga mahir. Kursus ini mencakup semua konsep penting yang Anda butuhkan untuk membangun aplikasi web modern yang scalable dan maintainable.',
    price: 299000,
    originalPrice: 499000,
    discount: 40,
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop',
    rating: 4.8,
    reviewCount: 2341,
    duration: '12 jam',
    level: 'Menengah',
    category: 'Teknologi',
    enrolledCount: 1250,
    progress: 65,
    lastAccessed: '2 jam lalu',
    completedModules: 5,
    totalModules: 8,
    learningPoints: [
      'Fundamental React: Components, Props, State, dan Hooks',
      'TypeScript integration dengan React',
      'State Management dengan Context API dan Redux',
      'REST API integration dan data fetching',
      'Testing dan deployment',
    ],
    curriculum: [
      {
        id: 'ch1',
        title: 'Pengenalan React',
        modules: [
          { id: 'm1', title: 'Apa itu React?', type: 'video', duration: '10:30', completed: true, videoUrl: 'https://vjs.zencdn.net/v/oceans.mp4', content: '<p>React adalah pustaka JavaScript front-end sumber terbuka untuk membangun antarmuka pengguna atau komponen UI. React dikelola oleh Facebook dan komunitas pengembang individu dan perusahaan.</p><p>Dalam video ini, kita akan membahas:</p><ul><li>Sejarah singkat React</li><li>Mengapa menggunakan React</li><li>Konsep Virtual DOM</li></ul>', notes: [{ id: 'n1', timestamp: 15.5, text: 'Konsep Virtual DOM sangat penting untuk efisiensi render' }, { id: 'n2', timestamp: 42.0, text: 'React diperkenalkan pada tahun 2013' }] },
          { id: 'm2', title: 'Setup Environment', type: 'text', duration: '15 min read', completed: true, content: '<h2>Persiapan Lingkungan Pengembangan (Setup Environment)</h2><p>Sebelum kita mulai menulis kode React, kita perlu menyiapkan beberapa alat:</p><h3>1. Node.js dan npm</h3><p>Unduh dan instal Node.js dari situs resminya. npm (Node Package Manager) akan otomatis terinstal bersama Node.js.</p><h3>2. Kode Editor</h3><p>Kami merekomendasikan <strong>Visual Studio Code</strong> karena cepat, ringan, dan memiliki banyak ekstensi berguna untuk pengembangan React.</p><h3>3. Ekstensi VS Code</h3><ul><li>ESLint</li><li>Prettier</li><li>ES7+ React/Redux/React-Native snippets</li></ul>' },
          { id: 'm3', title: 'Kuis: Pengenalan', type: 'quiz', questionCount: 5, completed: true },
        ],
      },
      {
        id: 'ch2',
        title: 'Components & Props',
        modules: [
          { id: 'm4', title: 'Functional Components', type: 'video', duration: '12:45', completed: true },
          { id: 'm5', title: 'Props & Children', type: 'video', duration: '18:30', completed: true },
          { id: 'm6', title: 'Kuis: Components', type: 'quiz', questionCount: 5, completed: false },
        ],
      },
      {
        id: 'ch3',
        title: 'Hooks',
        modules: [
          { id: 'm7', title: 'useState & useEffect', type: 'video', duration: '20:15', completed: false },
          { id: 'm8', title: 'Custom Hooks', type: 'video', duration: '16:40', completed: false },
          { id: 'm9', title: 'Kuis: Hooks', type: 'quiz', questionCount: 5, completed: false },
        ],
      },
    ],
  },
  {
    id: 'c2',
    instructorId: 'u3',
    instructorName: 'Siti Nurhaliza',
    instructorPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    title: 'Digital Marketing Mastery',
    description: 'Kuasai strategi digital marketing terkini untuk mengembangkan bisnis Anda secara online.',
    price: 349000,
    originalPrice: 549000,
    discount: 36,
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
    rating: 4.9,
    reviewCount: 890,
    duration: '15 jam',
    level: 'Pemula',
    category: 'Marketing',
    enrolledCount: 890,
    learningPoints: ['SEO Optimization', 'Social Media Marketing', 'Google Ads', 'Content Strategy'],
    curriculum: [
      {
        id: 'ch4',
        title: 'Dasar Digital Marketing',
        modules: [
          { id: 'm10', title: 'Pengenalan Digital Marketing', type: 'video', duration: '12:00' },
          { id: 'm11', title: 'Marketing Funnel', type: 'video', duration: '15:30' },
        ],
      },
    ],
  },
  {
    id: 'c3',
    instructorId: 'u4',
    instructorName: 'Ahmad Wijaya',
    instructorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    title: 'Data Science dengan Python',
    description: 'Pelajari data science dan machine learning menggunakan Python dari nol.',
    price: 399000,
    originalPrice: 599000,
    discount: 33,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
    rating: 4.7,
    reviewCount: 2100,
    duration: '20 jam',
    level: 'Menengah',
    category: 'Teknologi',
    enrolledCount: 2100,
    learningPoints: ['Python Fundamentals', 'Pandas & NumPy', 'Machine Learning', 'Data Visualization'],
    curriculum: [
      {
        id: 'ch5',
        title: 'Python Basics',
        modules: [
          { id: 'm12', title: 'Instalasi Python', type: 'video', duration: '8:00' },
          { id: 'm13', title: 'Variabel & Tipe Data', type: 'video', duration: '14:20' },
        ],
      },
    ],
  },
  {
    id: 'c4',
    instructorId: 'u5',
    instructorName: 'Rina Kusuma',
    instructorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    title: 'UI/UX Design Principles',
    description: 'Kuasai prinsip desain UI/UX untuk membuat produk digital yang user-friendly.',
    price: 329000,
    originalPrice: 499000,
    discount: 34,
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
    rating: 4.9,
    reviewCount: 1580,
    duration: '18 jam',
    level: 'Pemula',
    category: 'Desain',
    enrolledCount: 1580,
    progress: 42,
    lastAccessed: 'kemarin',
    completedModules: 3,
    totalModules: 7,
    learningPoints: ['Design Thinking', 'Wireframing', 'Prototyping', 'Usability Testing'],
    curriculum: [
      {
        id: 'ch6',
        title: 'Dasar UI/UX',
        modules: [
          { id: 'm14', title: 'Apa itu UI/UX?', type: 'video', duration: '10:00' },
          { id: 'm15', title: 'Prinsip Desain', type: 'video', duration: '16:45' },
        ],
      },
    ],
  },
  {
    id: 'c5',
    instructorId: 'u6',
    instructorName: 'Dedi Kurniawan',
    instructorPhoto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face',
    title: 'Business Strategy & Management',
    description: 'Strategi bisnis komprehensif untuk pemimpin masa depan.',
    price: 279000,
    originalPrice: 449000,
    discount: 38,
    thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
    rating: 4.6,
    reviewCount: 720,
    duration: '14 jam',
    level: 'Lanjutan',
    category: 'Bisnis',
    enrolledCount: 720,
    learningPoints: ['Strategic Planning', 'Leadership', 'Market Analysis', 'Financial Management'],
    curriculum: [
      {
        id: 'ch7',
        title: 'Strategi Bisnis',
        modules: [
          { id: 'm16', title: 'Pengenalan Strategi', type: 'video', duration: '11:00' },
        ],
      },
    ],
  },
  {
    id: 'c6',
    instructorId: 'u7',
    instructorName: 'Lina Marlina',
    instructorPhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face',
    title: 'Mobile App Development',
    description: 'Belajar mengembangkan aplikasi mobile cross-platform dengan React Native.',
    price: 379000,
    originalPrice: 599000,
    discount: 37,
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop',
    rating: 4.8,
    reviewCount: 950,
    duration: '22 jam',
    level: 'Menengah',
    category: 'Teknologi',
    enrolledCount: 950,
    learningPoints: ['React Native', 'Mobile UI', 'Navigation', 'App Deployment'],
    curriculum: [
      {
        id: 'ch8',
        title: 'Intro React Native',
        modules: [
          { id: 'm17', title: 'Setup React Native', type: 'video', duration: '13:00' },
        ],
      },
    ],
  },
];

export const enrolledCourses: Course[] = [
  { ...courses[0], progress: 65, lastAccessed: '2 jam lalu', completedModules: 5, totalModules: 8 },
  { ...courses[3], progress: 42, lastAccessed: 'kemarin', completedModules: 3, totalModules: 7 },
  {
    id: 'c7',
    instructorId: 'u4',
    instructorName: 'Ahmad Fauzi',
    instructorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    title: 'JavaScript Modern: ES6 hingga ES2023',
    description: 'Pelajari fitur-fitur modern JavaScript.',
    price: 249000,
    thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop',
    rating: 4.7,
    reviewCount: 1200,
    duration: '16 jam',
    level: 'Menengah',
    category: 'Teknologi',
    progress: 28,
    lastAccessed: '3 hari lalu',
    completedModules: 2,
    totalModules: 10,
    learningPoints: [],
    curriculum: [],
  },
];

export const articles: Article[] = [
  {
    id: 'a1',
    authorId: 'u4',
    authorName: 'Dr. Andi Wijaya',
    authorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    slug: '10-tips-belajar-efektif',
    title: '10 Tips Belajar Efektif untuk Mahasiswa',
    excerpt: 'Pelajari strategi belajar yang terbukti efektif untuk meningkatkan pemahaman dan retensi materi.',
    content: `Belajar efektif adalah kunci kesuksesan akademik. Namun, banyak mahasiswa yang masih kesulitan menemukan metode belajar yang tepat. Artikel ini akan membahas 10 tips yang telah terbukti membantu ribuan mahasiswa meningkatkan pemahaman dan retensi materi.

## 1. Buat Jadwal Belajar Teratur

Konsistensi adalah kunci. Buatlah jadwal belajar yang realistis dan patuhi jadwal tersebut. Alokasikan waktu khusus setiap hari untuk belajar, bahkan jika hanya 30 menit.

## 2. Gunakan Teknik Pomodoro

Teknik Pomodoro melibatkan belajar selama 25 menit, kemudian istirahat 5 menit. Metode ini membantu menjaga fokus dan mencegah kelelahan mental.

## 3. Aktif Membuat Catatan

Jangan hanya membaca pasif. Buatlah catatan dengan kata-kata Anda sendiri. Proses menulis ulang membantu otak memproses dan menyimpan informasi lebih baik.

## 4. Ajarkan Materi ke Orang Lain

Salah satu cara terbaik untuk memastikan Anda benar-benar memahami materi adalah dengan mengajarkannya kepada orang lain. Ini memaksa Anda untuk mengorganisir pemikiran dan mengidentifikasi gap dalam pemahaman.

## Kesimpulan

Belajar efektif membutuhkan strategi dan konsistensi. Cobalah berbagai metode dan temukan kombinasi yang paling cocok untuk Anda. Ingat, setiap orang memiliki gaya belajar yang berbeda.`,
    thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=250&fit=crop',
    category: 'Teknologi',
    readTime: '5 menit baca',
    publishedAt: '2 hari lalu',
    relatedCourseId: 'c1',
  },
  {
    id: 'a2',
    authorId: 'u3',
    authorName: 'Siti Nurhaliza',
    authorPhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    slug: 'cara-meningkatkan-produktivitas',
    title: 'Cara Meningkatkan Produktivitas Kerja',
    excerpt: 'Temukan metode dan tools yang dapat membantu Anda meningkatkan produktivitas kerja sehari-hari.',
    content: 'Artikel lengkap tentang produktivitas kerja...',
    thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop',
    category: 'Pengembangan Diri',
    readTime: '7 menit baca',
    publishedAt: '3 hari lalu',
  },
  {
    id: 'a3',
    authorId: 'u2',
    authorName: 'Budi Santoso',
    authorPhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    slug: 'panduan-digital-marketing-2024',
    title: 'Panduan Lengkap Digital Marketing 2024',
    excerpt: 'Strategi digital marketing terkini yang wajib Anda ketahui untuk mengembangkan bisnis online.',
    content: 'Artikel lengkap tentang digital marketing...',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
    category: 'Marketing',
    readTime: '10 menit baca',
    publishedAt: '5 hari lalu',
    relatedCourseId: 'c2',
  },
  {
    id: 'a4',
    authorId: 'u4',
    authorName: 'Ahmad Wijaya',
    authorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    slug: 'mengenal-machine-learning',
    title: 'Mengenal Machine Learning untuk Pemula',
    excerpt: 'Pengenalan konsep dasar machine learning dan aplikasinya dalam kehidupan sehari-hari.',
    content: 'Artikel lengkap tentang machine learning...',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop',
    category: 'Teknologi',
    readTime: '8 menit baca',
    publishedAt: '1 minggu lalu',
    relatedCourseId: 'c3',
  },
];

export const transactions: Transaction[] = [
  {
    id: 't1',
    userId: 'u1',
    courseId: 'c1',
    courseTitle: 'Web Development Fundamentals',
    courseThumbnail: courses[0].thumbnail,
    amount: 299000,
    status: 'completed',
    paymentMethod: 'Virtual Account - BCA',
    date: '15 Nov 2025',
  },
  {
    id: 't2',
    userId: 'u1',
    courseId: 'c4',
    courseTitle: 'UI/UX Design Principles',
    courseThumbnail: courses[3].thumbnail,
    amount: 329000,
    status: 'completed',
    paymentMethod: 'E-Wallet - GoPay',
    date: '10 Nov 2025',
  },
  {
    id: 't3',
    userId: 'u1',
    courseId: 'c2',
    courseTitle: 'Digital Marketing Mastery',
    courseThumbnail: courses[1].thumbnail,
    amount: 349000,
    status: 'pending',
    paymentMethod: 'Virtual Account - Mandiri',
    date: '20 Nov 2025',
  },
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Apa itu React?',
    options: ['Framework CSS', 'Library JavaScript untuk membangun UI', 'Database', 'Backend framework'],
    correctAnswer: 1,
  },
  {
    id: 'q2',
    question: 'Apa fungsi dari useState di React?',
    options: ['Routing', 'Mengelola state komponen', 'Styling', 'Fetching data'],
    correctAnswer: 1,
  },
  {
    id: 'q3',
    question: 'JSX adalah singkatan dari?',
    options: ['JavaScript XML', 'Java Standard Extension', 'JSON Extended', 'JavaScript Extra'],
    correctAnswer: 0,
  },
  {
    id: 'q4',
    question: 'Apa yang dimaksud dengan props di React?',
    options: ['Properti CSS', 'Data yang dikirim ke komponen', 'State global', 'Event handler'],
    correctAnswer: 1,
  },
  {
    id: 'q5',
    question: 'Hook mana yang digunakan untuk side effects?',
    options: ['useState', 'useContext', 'useEffect', 'useReducer'],
    correctAnswer: 2,
  },
];

export const revenueData: RevenueData[] = [
  { date: '1 Okt', revenue: 80000 },
  { date: '5 Okt', revenue: 120000 },
  { date: '9 Okt', revenue: 95000 },
  { date: '14 Okt', revenue: 150000 },
  { date: '19 Okt', revenue: 110000 },
  { date: '24 Okt', revenue: 180000 },
  { date: '30 Okt', revenue: 160000 },
];

export const topCourses: TopCourse[] = [
  { title: 'React Advanced Course', soldCount: 120, revenue: 'Rp 1.2jt', growth: '+12%' },
  { title: 'TypeScript Fundamentals', soldCount: 85, revenue: 'Rp 850k', growth: '+12%' },
  { title: 'Next.js Complete Guide', soldCount: 40, revenue: 'Rp 400k', growth: '+12%' },
];

export const recentActivities: Activity[] = [
  { id: 'act1', title: "Artikel 'React Hooks' disetujui", time: '2 jam lalu', status: 'Disetujui' },
  { id: 'act2', title: "Penjualan kursus 'TypeScript'", time: '5 jam lalu', status: 'Terjual' },
  { id: 'act3', title: "Artikel 'Next.js Guide' pending", time: '1 hari lalu', status: 'Pending' },
];

export const coupons: Coupon[] = [
  { id: 'cp1', code: 'BELAJAR50', discount: 50, type: 'percentage', usageLimit: 100, usageCount: 45, expiresAt: '31 Des 2025', active: true },
  { id: 'cp2', code: 'DISKON30K', discount: 30000, type: 'fixed', usageLimit: 50, usageCount: 12, expiresAt: '15 Jan 2026', active: true },
  { id: 'cp3', code: 'WELCOME20', discount: 20, type: 'percentage', usageLimit: 200, usageCount: 180, expiresAt: '1 Des 2025', active: false },
];

export const notifications: Notification[] = [
  { id: 'n1', title: 'Artikel Disetujui', message: "Artikel 'React Hooks Advanced' telah disetujui oleh admin.", type: 'success', read: false, date: '2 jam lalu' },
  { id: 'n2', title: 'Penjualan Baru', message: "Kursus 'TypeScript Fundamentals' dibeli oleh user baru.", type: 'info', read: false, date: '5 jam lalu' },
  { id: 'n3', title: 'Penarikan Diproses', message: 'Penarikan dana Rp 500.000 sedang diproses.', type: 'warning', read: true, date: '1 hari lalu' },
  { id: 'n4', title: 'Review Baru', message: "Kursus 'React Advanced' mendapat review bintang 5!", type: 'success', read: true, date: '2 hari lalu' },
];

export const categories = ['Semua', 'Teknologi', 'Bisnis', 'Desain', 'Marketing', 'Pengembangan Diri'];

export const payoutHistory: PayoutHistory[] = [
  { id: 'p1', amount: 1500000, status: 'Success', date: '10 Jun 2026' },
  { id: 'p2', amount: 2000000, status: 'Success', date: '01 Jun 2026' },
  { id: 'p3', amount: 500000, status: 'Processing', date: '15 Jun 2026' },
];
