# Telecom Billing System - Frontend

A complete frontend-only Telecom Billing System built with React.js, Tailwind CSS, and modern web technologies.

## 🚀 Features

### User Features
- ✅ User Authentication (Signup/Login)
- ✅ Dashboard with usage statistics
- ✅ Browse and subscribe to plans
- ✅ View billing history and pay bills
- ✅ Profile management
- ✅ Support ticket system

### Admin Features
- ✅ Admin authentication
- ✅ User management (CRUD operations)
- ✅ Plan management (CRUD operations)
- ✅ Billing management
- ✅ Analytics and reports with charts

## 🛠️ Tech Stack

- **React.js** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router v6** - Routing
- **React Hook Form + Zod** - Form validation
- **Recharts** - Charts and analytics
- **React Hot Toast** - Notifications
- **localStorage** - Data persistence (mock backend)

## 📦 Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🔐 Demo Credentials

### User Account
- **Email:** user@example.com
- **Password:** user123

### Admin Account
- **Email:** admin@telecom.com
- **Password:** admin123

## 📁 Project Structure

```
src/
├── api/              # Mock API functions
├── components/       # Reusable components
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── PlanCard.jsx
│   ├── DashboardCard.jsx
│   ├── Table.jsx
│   ├── LoadingSkeleton.jsx
│   └── MobileNav.jsx
├── context/          # React Context
│   └── AuthContext.jsx
├── pages/            # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── user/         # User pages
│   │   ├── Dashboard.jsx
│   │   ├── Plans.jsx
│   │   ├── Billing.jsx
│   │   ├── BillDetails.jsx
│   │   ├── Profile.jsx
│   │   └── Support.jsx
│   └── admin/         # Admin pages
│       ├── AdminLogin.jsx
│       ├── Dashboard.jsx
│       ├── ManageUsers.jsx
│       ├── ManagePlans.jsx
│       ├── ManageBilling.jsx
│       └── Reports.jsx
├── routes/           # Routing configuration
│   ├── AppRoutes.jsx
│   └── ProtectedRoute.jsx
├── utils/            # Utility functions
│   └── constants.js
├── App.jsx           # Main app component
└── main.jsx          # Entry point
```

## 🎨 Pages Overview

### Public Pages
1. **Home** - Landing page with hero section and features
2. **Login** - User/Admin login page
3. **Signup** - User registration

### User Pages
4. **Dashboard** - Overview of plan, usage, and recent bills
5. **Plans** - Browse and subscribe to available plans
6. **Billing** - View all bills and payment history
7. **Bill Details** - Detailed invoice view with payment option
8. **Profile** - Update personal information and password
9. **Support** - Create and view support tickets

### Admin Pages
10. **Admin Login** - Admin authentication
11. **Admin Dashboard** - Overview with key metrics
12. **Manage Users** - CRUD operations for users
13. **Manage Plans** - CRUD operations for subscription plans
14. **Manage Billing** - Update bill statuses
15. **Reports** - Analytics with charts (Revenue, User Growth, Plan Distribution)

## 🎯 Key Features

- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Protected Routes** - Role-based access control
- **Form Validation** - Zod schema validation with React Hook Form
- **Mock Backend** - localStorage-based data persistence
- **Toast Notifications** - User feedback for all actions
- **Loading States** - Skeleton loaders for better UX
- **Charts & Analytics** - Recharts integration for admin reports

## 🔒 Authentication

- Authentication state managed via React Context
- Token and user data stored in localStorage
- Protected routes with role-based access
- Automatic redirects based on authentication status

## 📱 Responsive Design

- Mobile bottom navigation for users
- Collapsible sidebar for admin
- Responsive grid layouts
- Mobile-optimized forms and tables

## 🎨 Styling

- Tailwind CSS with custom color scheme (pink/red primary)
- Custom utility classes for buttons and inputs
- Consistent design system across all pages
- Smooth transitions and hover effects

## 🚫 What's NOT Included

- Backend server
- Database connection
- Payment gateway integration
- Real API endpoints

## 📝 Notes

- All data is stored in browser localStorage
- Data persists across page refreshes
- Default users and plans are initialized on first load
- Charts use dummy data generated from localStorage

## 🐛 Troubleshooting

If you encounter any issues:

1. Clear browser localStorage and refresh
2. Make sure all dependencies are installed
3. Check browser console for errors
4. Verify Node.js version (recommended: 18+)

## 📄 License

This project is for demonstration purposes only.
