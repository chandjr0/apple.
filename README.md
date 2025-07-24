# AppleDot Affiliate Hub

A modern Next.js admin panel for AppleDot Studio's TikTok Shop Partner Center, designed to replicate the TikTok Shop Partner Center UI with pixel-perfect accuracy.

## 🚀 Features

- **Campaign Management**: Create, manage, and track affiliate campaigns
- **Creator Analytics**: Comprehensive analytics dashboard for creator performance
- **Find Creators**: Search and discover new creators for partnerships
- **Product Management**: Manage product catalog and inventory
- **Financial Tracking**: Monitor revenue and earnings
- **Responsive Design**: Fully responsive for desktop, tablet, and mobile
- **Modern UI**: Clean, professional interface inspired by TikTok Shop Partner Center

## 🛠 Tech Stack

- **Framework**: Next.js 15.4.1 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **UI Components**: Headless UI
- **State Management**: React Context API

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── campaigns/         # Campaign management pages
│   ├── creators/          # Creator management pages
│   ├── analytics/         # Analytics dashboard pages
│   ├── products/          # Product management pages
│   └── finance/           # Financial tracking pages
├── components/            # Reusable UI components
│   └── core/             # Core layout components
├── constants/            # Data and configuration
├── context/              # React Context providers
└── lib/                  # Utility functions
```

## 🎯 Key Pages

### Campaign Management
- **My Campaigns** (`/campaigns/my`): View and manage active campaigns
- **Create Campaign** (`/campaigns/create`): Create new affiliate campaigns

### Creator Management
- **Find Creators** (`/creators/find`): Discover and invite new creators
- **Manage Partnerships** (`/creators/partnerships`): Manage existing partnerships

### Analytics
- **Creator Analytics** (`/analytics/creator`): Detailed creator performance metrics

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

The application follows the TikTok Shop Partner Center design system with:
- Clean, minimalist interface
- Professional color scheme
- Consistent spacing and typography
- Responsive grid layouts
- Interactive hover states and animations

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full-featured admin panel experience
- **Tablet**: Optimized layout for medium screens
- **Mobile**: Mobile-friendly navigation and interactions

## 🔧 Customization

### Branding
- Update the header logo and branding in `src/components/core/Header.jsx`
- Modify color schemes in `tailwind.config.js`
- Customize navigation items in `src/constants/constants.js`

### Data
- Replace sample data in `src/constants/constants.js` with real data
- Add new pages and routes as needed
- Extend the navigation structure for additional features

## 📄 License

This project is developed for AppleDot Studio as a TikTok MCN & TAP official partner.

## 🤝 Contributing

This is a client-specific project for AppleDot Studio. For any modifications or enhancements, please contact the development team.

---

**AppleDot Studio** - TikTok MCN & TAP Official Partner
