# Quick Setup Guide

## 🚀 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🔐 Test Credentials

### User Login
- Email: `user@example.com`
- Password: `user123`

### Admin Login
- Email: `admin@telecom.com`
- Password: `admin123`

## 📱 Features to Test

### As a User:
1. Sign up for a new account
2. Browse and subscribe to plans
3. View billing history
4. Pay bills
5. Update profile
6. Create support tickets

### As an Admin:
1. Login at `/admin/login`
2. View dashboard with statistics
3. Manage users (Create, Edit, Delete)
4. Manage plans (Create, Edit, Delete)
5. Update bill statuses
6. View analytics and reports with charts

## 🎨 UI Features

- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Mobile bottom navigation for users
- ✅ Collapsible sidebar for admin
- ✅ Loading skeletons
- ✅ Toast notifications
- ✅ Form validation
- ✅ Protected routes
- ✅ Role-based access

## 📊 Data Storage

- All data is stored in browser `localStorage`
- Data persists across page refreshes
- Default users and plans are auto-created on first load
- Clear localStorage to reset all data

## 🐛 Troubleshooting

If styles don't load:
- Make sure Tailwind CSS is properly configured
- Check that `postcss.config.js` exists
- Verify `tailwind.config.js` is in root directory

If routes don't work:
- Ensure React Router is installed
- Check browser console for errors

If charts don't display:
- Verify Recharts is installed
- Check browser console for errors

## 📝 Notes

- This is a frontend-only application
- No backend server required
- All API calls are mocked using localStorage
- Perfect for demonstration and portfolio purposes

