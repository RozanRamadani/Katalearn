import type { User, Course, Article, Transaction } from './index';

// ========== Admin Types ==========

export interface AdminUser extends User {
  role: 'admin';
  isSuperAdmin?: boolean;
  lastLogin?: string;
  createdAt?: string;
}

export interface AdminStats {
  pendingContent: number;
  pendingPayouts: number;
  revenue24h: number;
  newUsers: number;
  pendingContentChange: number;
  pendingPayoutsChange: number;
  revenueChange: number;
  newUsersChange: number;
}

export interface AdminRevenueData {
  date: string;
  revenue: number;
  transactions: number;
}

export interface SystemLog {
  id: string;
  message: string;
  type: 'content' | 'transaction' | 'user' | 'system';
  timestamp: string;
  relativeTime: string;
}

// ========== Moderation Types ==========

export interface PendingContent {
  id: string;
  type: 'article' | 'course';
  title: string;
  author: string;
  authorId: string;
  authorPhoto: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  description: string;
  category: string;
  thumbnail: string;
}

export interface KYCSubmission {
  id: string;
  instructorId: string;
  instructorName: string;
  instructorPhoto: string;
  nik: string;
  address: string;
  ktpImageUrl: string;
  selfieKtpUrl: string;
  submittedAt: string;
  status: 'pending' | 'verified' | 'rejected';
}

// ========== CMS Types ==========

export interface CMSContent {
  id: string;
  title: string;
  type: 'article' | 'course';
  author: string;
  authorId: string;
  status: 'live' | 'draft' | 'rejected';
  category: string;
  publishedAt: string;
  views: number;
  featured: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  courseCount: number;
  createdAt: string;
}

// ========== User Management Types ==========

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'instructor' | 'admin';
  photoUrl: string;
  status: 'active' | 'deactivated';
  joinDate: string;
  lastActive: string;
  kycStatus?: 'pending' | 'verified' | 'rejected';
  totalTransactions?: number;
  totalSpent?: number;
  coursesCount?: number;
}

// ========== Financial Types ==========

export interface AdminTransaction {
  id: string;
  date: string;
  studentName: string;
  studentId: string;
  itemTitle: string;
  itemType: 'course' | 'article';
  instructorName: string;
  instructorId: string;
  amount: number;
  status: 'success' | 'refunded' | 'pending';
  paymentMethod: string;
}

export interface PayoutRequest {
  id: string;
  instructorId: string;
  instructorName: string;
  instructorPhoto: string;
  bankName: string;
  accountNumber: string;
  amount: number;
  requestedAt: string;
  status: 'pending' | 'paid' | 'rejected';
  rejectionReason?: string;
}

// ========== Reports Types ==========

export interface SalesTrend {
  month: string;
  sales: number;
  revenue: number;
}

export interface TopInstructor {
  id: string;
  name: string;
  photo: string;
  totalSales: number;
  totalRevenue: number;
  rating: number;
  coursesCount: number;
}

export interface TopCourseReport {
  id: string;
  title: string;
  instructorName: string;
  sales: number;
  revenue: number;
  rating: number;
}

// ========== Settings Types ==========

export interface PlatformSettings {
  platformFeePercent: number;
  minimumPayout: number;
  apiKeyStripe: string;
  apiKeyMidtrans: string;
  maintenanceMode: boolean;
}

export interface AdminRole {
  id: string;
  name: string;
  email: string;
  photoUrl: string;
  role: 'admin' | 'super_admin';
  permissions: string[];
  createdAt: string;
  lastLogin: string;
}
