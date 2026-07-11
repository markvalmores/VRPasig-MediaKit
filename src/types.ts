export interface BrandSwatch {
  name: string;
  hex: string;
  description: string;
  bgClass: string;
  textClass: string;
}

export interface ViewportProfile {
  id: string;
  name: string;
  resolution: string;
  aspectRatio: string;
  browser: string;
  notes: string;
  category: string;
}

export interface LoungeHotspot {
  id: string;
  name: string;
  x: number; // percentage from left
  y: number; // percentage from top
  description: string;
  hardware: string;
  capacity: string;
}

export interface CommunityPost {
  id: string;
  title: string;
  category: string;
  author: string;
  content: string;
  upvotes: number;
  userVoted?: 'up' | 'down';
  timestamp: string;
  comments: Array<{
    id: string;
    author: string;
    text: string;
    timestamp: string;
  }>;
  reactions: Record<string, number>;
}

export interface SupportChannel {
  id: string;
  name: string;
  role: string;
  avatar: string;
  status: 'online' | 'busy' | 'offline';
  initialGreeting: string;
}

export interface SupportMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
}

export interface BookingFormState {
  experienceId: string;
  fullName: string;
  mobileNumber: string;
  date: string;
  duration: string;
  gcashRef: string;
}

export interface BookingTicket {
  ticketId: string;
  experienceName: string;
  fullName: string;
  mobileNumber: string;
  date: string;
  duration: string;
  gcashRef: string;
  price: number;
  timestamp: string;
  status: 'pending' | 'verified';
}
