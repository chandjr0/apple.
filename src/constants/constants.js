import {
  Home,
  Users,
  Target,
  BarChart3,
  DollarSign,
  Package,
  Settings,
  User,
  MessageSquare,
  Bell,
  HelpCircle,
  Search,
  MoreHorizontal,
  Plus,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Heart,
  Star,
  Copy,
  Calendar,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  Grid3X3,
  List,
  Play,
  Mail,
  Phone,
  Globe,
  MapPin,
  Hash,
  Tag,
  Award,
  Zap,
} from "lucide-react";

// Navigation structure for AppleDot Affiliate Hub
export const navigationItems = [
  {
    id: "mcn",
    label: "MCN (Creator Management)",
    icon: Users,
    href: "/mcn",
    subItems: [
      { id: "mcn-dashboard", label: "MCN Dashboard", href: "/mcn" },
      { id: "creators", label: "Creators", href: "/creators" },
      { id: "agreements", label: "Agreements", href: "/creators/agreements" },
      { id: "onboarding", label: "Onboarding & Invitations", href: "/creators/invitations" },
      { id: "creator-analytics", label: "Creator Analytics", href: "/analytics/creator" },
    ],
  },
  {
    id: "tap",
    label: "TAP (Campaign Management)",
    icon: Target,
    href: "/tap",
    subItems: [
      { id: "tap-dashboard", label: "TAP Dashboard", href: "/tap" },
      { id: "sellers", label: "Sellers", href: "/sellers" },
      {
        id: "campaigns", label: "Campaigns", href: "/campaigns", subItems: [
          { id: "my-campaigns", label: "My Campaigns", href: "/campaigns/my-campaigns" },
          { id: "seller-campaigns", label: "Seller Campaigns", href: "/campaigns/seller-campaigns" },
        ]
      },
      { id: "products", label: "Products", href: "/products" },
      { id: "commission", label: "Commission Settings", href: "/commission" },
      { id: "tap-analytics", label: "TAP Analytics", href: "/analytics/overview" },
    ],
  },
  {
    id: "growth-center",
    label: "Growth Center",
    icon: TrendingUp,
    href: "/growth",
  },
  {
    id: "finance",
    label: "Finance",
    icon: DollarSign,
    href: "/finance",
  },
  {
    id: "my-account",
    label: "My Account",
    icon: User,
    href: "/account",
  },
  {
    id: "admin",
    label: "Admin Panel",
    icon: Settings,
    href: "/admin",
    subItems: [
      { id: "team-members", label: "Team Members", href: "/team-members" },
      { id: "teams", label: "Teams", href: "/teams" },
    ],
  },
];

// Sample campaign data
export const sampleCampaigns = [
  {
    id: "7528002859817469697",
    name: "Lanbena x Appledot",
    status: "Ongoing",
    isPublished: false,
    registrationPeriod: {
      start: "2025-07-17",
      end: "2025-08-23",
    },
    campaignPeriod: {
      start: "2025-07-17",
      end: "2026-07-09",
    },
    pendingProducts: 3,
    approvedProducts: 0,
    description: "Lanbena skincare campaign collaboration with Appledot Studio",
    agency: "Appledot Studio",
    commissionRate: "≥ 20%",
  },
  {
    id: "7528002859817469698",
    name: "BELLA KEREPEK X APPLEDOT",
    status: "Ongoing",
    isPublished: false,
    registrationPeriod: {
      start: "2025-07-17",
      end: "2025-08-31",
    },
    campaignPeriod: {
      start: "2025-07-17",
      end: "2026-07-11",
    },
    pendingProducts: 35,
    approvedProducts: 0,
    description: "Bella Kerepek affiliate campaign by Appledot Studio",
    agency: "Appledot Studio",
    commissionRate: "≥ 15%",
  },
  {
    id: "7528002859817469699",
    name: "Gadget x Appledot",
    status: "Ongoing",
    isPublished: false,
    registrationPeriod: {
      start: "2025-07-17",
      end: "2025-08-31",
    },
    campaignPeriod: {
      start: "2025-07-17",
      end: "2026-07-11",
    },
    pendingProducts: 73,
    approvedProducts: 0,
    description: "Appledot Studio campaign for gadgets and electronics.",
    agency: "Appledot Studio",
    commissionRate: "≥ 20%",
  },
];

// Sample creator analytics data
export const sampleCreatorAnalytics = [
  {
    id: "klasterjue",
    username: "@klasterjue",
    realName: "cik jue | jue",
    avatar: "/avatars/creator1.jpg",
    salesAmount: 81752.45,
    views: 4271,
    clickThroughRate: 6483.05,
    engagementRate: 78076.17,
    percentage1: 0,
    percentage2: 0,
    level: "LVL 5",
    category: "Phones & Electronics, +2",
    demographics: "25.8K, Female 51%, 25-..",
    badge: "Fast growing",
  },
  {
    id: "hazwancheha",
    username: "@hazwancheha...",
    realName: "HAZWAN",
    avatar: "/avatars/creator2.jpg",
    salesAmount: 81219.67,
    views: 4031,
    clickThroughRate: 5534.75,
    engagementRate: 76986.76,
    percentage1: 0,
    percentage2: 0,
    level: "LVL 4",
    category: "Fashion & Beauty",
    demographics: "18.2K, Female 65%, 18-24",
    badge: "Trending",
  },
  {
    id: "surprisedeliver",
    username: "@surprisedeliver...",
    realName: "Liyana",
    avatar: "/avatars/creator3.jpg",
    salesAmount: 51113.76,
    views: 3310,
    clickThroughRate: 5931.45,
    engagementRate: 47991.34,
    percentage1: 34.57,
    percentage2: 4.44,
    level: "LVL 6",
    category: "Food & Beverage",
    demographics: "42.1K, Female 48%, 25-34",
    badge: "Top performer",
  },
  {
    id: "meeza350",
    username: "@meeza350",
    realName: "hilmi",
    avatar: "/avatars/creator4.jpg",
    salesAmount: 43793.53,
    views: 2148,
    clickThroughRate: 2214.75,
    engagementRate: 39735.46,
    percentage1: 0,
    percentage2: 0,
    level: "LVL 3",
    category: "Lifestyle",
    demographics: "12.5K, Male 55%, 25-34",
    badge: "Rising star",
  },
  {
    id: "adlinazurina369",
    username: "@adlinazurina369",
    realName: "adlina",
    avatar: "/avatars/creator5.jpg",
    salesAmount: 35569.52,
    views: 23717,
    clickThroughRate: 2994.21,
    engagementRate: 27811.03,
    percentage1: 29.68,
    percentage2: 7.59,
    level: "LVL 5",
    category: "Beauty & Personal Care",
    demographics: "31.7K, Female 72%, 18-24",
    badge: "Engagement leader",
  },
];

// Sample creators for Find Creators page
export const sampleCreators = [
  {
    id: "yaya_isha",
    username: "yaya_isha",
    realName: "Yaya Isha",
    avatar: "/avatars/yaya_isha.jpg",
    level: "LVL 5",
    category: "Phones & Electronics, +2",
    demographics: "25.8K, Female 51%, 25-..",
    badge: "Fast growing",
    videoThumbnail: "/videos/yaya_isha_thumb.jpg",
    gmv: "RM10K+",
    itemsSold: "22.1K",
    avgVideoViews: "754",
    engagementRate: "0.8%",
    isSaved: false,
  },
  {
    id: "kitt_malaysia",
    username: "kitt_malaysia",
    realName: "Kitt Malaysia",
    avatar: "/avatars/kitt_malaysia.jpg",
    level: "LVL 6",
    category: "Menswear & Underw.., +1",
    demographics: "59.2K, Female 43%, 25-..",
    badge: "Fast growing",
    videoThumbnail: "/videos/kitt_malaysia_thumb.jpg",
    gmv: "RM10K+",
    itemsSold: "28.2K",
    avgVideoViews: "2.6K",
    engagementRate: "0.4%",
    isSaved: false,
  },
  {
    id: "beauty_guru_malaysia",
    username: "beauty_guru_malaysia",
    realName: "Beauty Guru MY",
    avatar: "/avatars/beauty_guru.jpg",
    level: "LVL 7",
    category: "Beauty & Personal Care",
    demographics: "89.3K, Female 78%, 18-24",
    badge: "Top performer",
    videoThumbnail: "/videos/beauty_guru_thumb.jpg",
    gmv: "RM50K+",
    itemsSold: "45.7K",
    avgVideoViews: "5.2K",
    engagementRate: "1.2%",
    isSaved: true,
  },
  {
    id: "food_lover_my",
    username: "food_lover_my",
    realName: "Food Lover MY",
    avatar: "/avatars/food_lover.jpg",
    level: "LVL 4",
    category: "Food & Beverage",
    demographics: "34.1K, Female 62%, 25-34",
    badge: "Trending",
    videoThumbnail: "/videos/food_lover_thumb.jpg",
    gmv: "RM25K+",
    itemsSold: "18.9K",
    avgVideoViews: "3.1K",
    engagementRate: "0.9%",
    isSaved: false,
  },
];

// Sample team members data
export const sampleTeamMembers = [
  {
    id: "1",
    name: "Abdul M",
    email: "abdul@appledotstudio.com",
    role: "Admin",
    avatar: "/avatars/abdul.jpg",
    status: "active",
    joinDate: "2024-01-15",
    lastActive: "2025-07-17",
  },
  {
    id: "2",
    name: "Sarah Chen",
    email: "sarah@appledotstudio.com",
    role: "Editor",
    avatar: "/avatars/sarah.jpg",
    status: "active",
    joinDate: "2024-03-20",
    lastActive: "2025-07-16",
  },
  {
    id: "3",
    name: "Mike Rodriguez",
    email: "mike@appledotstudio.com",
    role: "Viewer",
    avatar: "/avatars/mike.jpg",
    status: "active",
    joinDate: "2024-06-10",
    lastActive: "2025-07-15",
  },
];

// Sample video tracker data
export const sampleVideos = [
  {
    id: "1",
    title: "Lanbena Skincare Review",
    creator: "@klasterjue",
    campaign: "Lanbena x Appledot",
    status: "approved",
    views: 15420,
    likes: 2340,
    comments: 156,
    shares: 89,
    uploadDate: "2025-07-15",
    thumbnail: "/videos/video1_thumb.jpg",
  },
  {
    id: "2",
    title: "Bella Kerepek Taste Test",
    creator: "@hazwancheha",
    campaign: "BELLA KEREPEK X APPLEDOT",
    status: "pending",
    views: 8920,
    likes: 1240,
    comments: 89,
    shares: 45,
    uploadDate: "2025-07-16",
    thumbnail: "/videos/video2_thumb.jpg",
  },
  {
    id: "3",
    title: "Gadget Unboxing Experience",
    creator: "@surprisedeliver",
    campaign: "gadget x appledot",
    status: "approved",
    views: 23450,
    likes: 3450,
    comments: 234,
    shares: 167,
    uploadDate: "2025-07-14",
    thumbnail: "/videos/video3_thumb.jpg",
  },
];

// Utility functions
export const getStatusColor = (status) => {
  switch (status) {
    case "Ongoing":
      return "bg-green-100 text-green-800 border-green-200";
    case "Upcoming":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "Completed":
      return "bg-gray-100 text-gray-800 border-gray-200";
    case "Draft":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export const getVideoStatusColor = (status) => {
  switch (status) {
    case "approved":
      return "bg-green-100 text-green-800 border-green-200";
    case "pending":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "rejected":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-MY', {
    style: 'currency',
    currency: 'MYR',
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatNumber = (number) => {
  if (number >= 1000000) {
    return (number / 1000000).toFixed(1) + 'M';
  } else if (number >= 1000) {
    return (number / 1000).toFixed(1) + 'K';
  }
  return number.toString();
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

// Language options for the language dropdown
export const languageOptions = [
  { code: "EN", name: "English", flag: "🇺🇸" },
  { code: "DE", name: "Deutsch", flag: "🇩🇪" },
  { code: "ES", name: "Español", flag: "🇪🇸" },
  { code: "FR", name: "Français", flag: "🇫🇷" },
  { code: "IT", name: "Italiano", flag: "🇮🇹" },
  { code: "MY", name: "Bahasa Melayu", flag: "🇲🇾" },
];

// Campaign status options
export const campaignStatusOptions = [
  "All Status",
  "Ongoing",
  "Upcoming",
  "Completed",
  "Draft",
];

// Creator filter options
export const creatorFilterOptions = [
  "All Creators",
  "High Performing",
  "Fast Growing",
  "Trending",
  "Recently Active",
];

// Video status options
export const videoStatusOptions = [
  "All Status",
  "Approved",
  "Pending",
  "Rejected",
];