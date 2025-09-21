# Juspay UI Developer Assignment

A pixel-perfect implementation of a modern dashboard application built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Pixel Perfect Design**: Exact implementation matching the provided Figma designs
- **Dark/Light Theme**: Toggle between dark and light themes with smooth transitions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Interactive Components**: Smooth animations and microinteractions using Framer Motion
- **Data Visualization**: Dynamic charts using Recharts library
- **Advanced Functionality**: 
  - Filtering, searching, and sorting for data tables
  - Pagination with customizable page sizes
  - Real-time theme switching
  - Mobile-responsive navigation

## 🛠️ Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Lucide React** for icons
- **React Router** for navigation

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd juspay-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Sidebar.tsx     # Navigation sidebar
│   ├── Header.tsx      # Top header bar
│   ├── StatsCard.tsx   # Statistics cards
│   ├── ChartCard.tsx   # Chart containers
│   ├── DataTable.tsx   # Data table component
│   └── RightSidebar.tsx # Right sidebar for notifications
├── pages/              # Page components
│   ├── LandingPage.tsx # Landing page
│   ├── Dashboard.tsx   # Main dashboard
│   └── OrdersList.tsx  # Orders list page
├── context/            # React context providers
│   └── ThemeContext.tsx # Theme management
├── data/               # Mock data
│   └── mockData.ts     # Sample data for charts and tables
├── types/              # TypeScript type definitions
│   └── index.ts        # Type definitions
├── utils/              # Utility functions
│   └── cn.ts           # Class name utility
└── App.tsx             # Main application component
```

## 🎨 Design Features

### Landing Page
- Animated hero section with gradient backgrounds
- Smooth entrance animations
- Interactive "Enter Dashboard" button
- Responsive design for all screen sizes

### Dashboard
- **Statistics Cards**: Animated cards showing key metrics
- **Charts**: Interactive bar charts, line charts, and pie charts
- **Data Tables**: Sortable and filterable product tables
- **Location Revenue**: Visual representation of revenue by location
- **Sales Channels**: Donut chart showing sales distribution

### Orders List
- **Advanced Filtering**: Search by order ID, user, project, or address
- **Sorting**: Click column headers to sort data
- **Pagination**: Navigate through large datasets
- **Row Selection**: Select individual or all rows
- **Status Indicators**: Color-coded status dots
- **Responsive Table**: Mobile-friendly table layout

## 🌙 Theme System

The application supports both dark and light themes with:
- Automatic theme persistence using localStorage
- Smooth transitions between themes
- Consistent color schemes across all components
- System preference detection

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: 
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px
- **Adaptive Layout**: Sidebar collapses on mobile, tables scroll horizontally
- **Touch Friendly**: Large touch targets for mobile interaction

## 🎭 Animations & Microinteractions

- **Page Transitions**: Smooth fade-in animations
- **Card Hover Effects**: Subtle scale and shadow changes
- **Button Interactions**: Press and hover states
- **Loading States**: Skeleton loading for better UX
- **Chart Animations**: Smooth data visualization transitions

## 🧪 Testing

Run the test suite:
```bash
npm test
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Manual Build
```bash
npm run build
```

The build artifacts will be stored in the `build/` directory.

## 📋 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🎯 Key Features Implemented

✅ **Pixel Perfect Implementation**
- Exact layout matching provided designs
- Proper spacing, typography, and colors
- Consistent component styling

✅ **Code Quality & Best Practices**
- TypeScript for type safety
- Reusable component architecture
- Clean, well-documented code
- Efficient rendering with React hooks

✅ **Motion & Microinteractions**
- Smooth animations using Framer Motion
- Hover effects and button states
- Page transition animations
- Performance-optimized animations

✅ **Functionality**
- Advanced filtering and searching
- Sorting capabilities
- Pagination system
- Dark/light theme toggle
- Responsive navigation

✅ **Responsive Design**
- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Adaptive layouts

## 🔧 Customization

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add the route to `App.tsx`
3. Update the sidebar navigation in `Sidebar.tsx`

### Modifying Themes
1. Update color schemes in `tailwind.config.js`
2. Modify theme context in `src/context/ThemeContext.tsx`
3. Update component styles as needed

### Adding New Charts
1. Import chart components from Recharts
2. Create data structure in `src/data/mockData.ts`
3. Implement in chart containers

## 📄 License

This project is created as part of the Juspay UI Developer Assignment.

## 👨‍💻 Developer

Built with ❤️ using React, TypeScript, and Tailwind CSS.

---

**Note**: This is a demonstration project showcasing modern React development practices and pixel-perfect UI implementation.
