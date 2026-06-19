export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  photoUrl: string;
  kycStatus?: 'not_started' | 'pending' | 'verified' | 'rejected';
}

export interface VideoNote {
  id: string;
  timestamp: number;
  text: string;
}

export interface Course {
  id: string;
  instructorId: string;
  instructorName: string;
  instructorPhoto: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  thumbnail: string;
  rating: number;
  reviewCount: number;
  duration: string;
  level: string;
  category: string;
  curriculum: Chapter[];
  learningPoints: string[];
  enrolledCount?: number;
  progress?: number;
  lastAccessed?: string;
  completedModules?: number;
  totalModules?: number;
}

export interface Chapter {
  id: string;
  title: string;
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  type: 'video' | 'text' | 'pdf' | 'quiz';
  duration?: string;
  questionCount?: number;
  completed?: boolean;
  content?: string;
  videoUrl?: string;
  notes?: VideoNote[];
}

export interface Article {
  id: string;
  authorId: string;
  authorName: string;
  authorPhoto: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  category: string;
  readTime: string;
  publishedAt: string;
  relatedCourseId?: string;
  saved?: boolean;
}

export interface CartItem {
  course: Course;
  quantity: number;
}

export interface Transaction {
  id: string;
  userId: string;
  courseId: string;
  courseTitle: string;
  courseThumbnail: string;
  amount: number;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  paymentMethod: string;
  date: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Certificate {
  id: string;
  courseTitle: string;
  studentName: string;
  instructorName: string;
  completionDate: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  read: boolean;
  date: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
  courseId?: string;
  usageLimit: number;
  usageCount: number;
  expiresAt: string;
  active: boolean;
}

export interface InstructorStats {
  totalRevenue: number;
  revenueGrowth: number;
  totalSales: number;
  salesGrowth: number;
  totalReaders: number;
  readersGrowth: number;
  pendingArticles: number;
}

export interface RevenueData {
  date: string;
  revenue: number;
}

export interface TopCourse {
  title: string;
  soldCount: number;
  revenue: string;
  growth: string;
}

export interface Activity {
  id: string;
  title: string;
  time: string;
  status: 'Disetujui' | 'Terjual' | 'Pending';
}

export interface PayoutHistory {
  id: string;
  amount: number;
  status: 'Success' | 'Processing' | 'Failed';
  date: string;
}
