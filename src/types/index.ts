// API Response Types
export interface ApiResponse<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

// Post Types
export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface PostWithUser extends Post {
  user?: User;
}

// User Types
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

// Component Props Types
export interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass' | 'gradient';
  onClick?: () => void;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

export interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

// Animation Types
export interface AnimationVariants {
  hidden: object;
  visible: object;
  exit?: object;
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon?: React.ReactNode;
}

// Dashboard Stats Types
export interface DashboardStats {
  totalPosts: number;
  totalUsers: number;
  recentActivity: number;
  systemHealth: 'good' | 'warning' | 'error';
}

// Error Types
export interface ErrorState {
  message: string;
  code?: string;
  retry?: () => void;
}
