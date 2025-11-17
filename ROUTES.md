# All Available Routes

This document lists all 14 pages available in the Telecom Billing System. **All pages are currently public and accessible without authentication.**

## 📱 Public / User Side Pages (8 pages)

### 1. Home Page
- **Route:** `/`
- **Description:** Landing page introducing the system, with login/signup links
- **Component:** `Home.jsx`
- **URL:** `http://localhost:5173/`

### 2. User Signup Page
- **Route:** `/signup`
- **Description:** Register with name, email, phone, password
- **Component:** `Signup.jsx`
- **URL:** `http://localhost:5173/signup`

### 3. User Login Page
- **Route:** `/login`
- **Description:** Secure login for customers
- **Component:** `Login.jsx`
- **URL:** `http://localhost:5173/login`

### 4. User Dashboard
- **Route:** `/dashboard`
- **Description:** Shows current plan, usage summary, latest bill
- **Component:** `user/Dashboard.jsx`
- **URL:** `http://localhost:5173/dashboard`

### 5. Plans Page
- **Route:** `/plans`
- **Description:** Lists available telecom plans; users can subscribe/change
- **Component:** `user/Plans.jsx`
- **URL:** `http://localhost:5173/plans`

### 6. Billing & Payment History Page
- **Route:** `/billing`
- **Description:** Displays monthly bills and payments, allows online payment
- **Component:** `user/Billing.jsx`
- **URL:** `http://localhost:5173/billing`

### 7. Bill Details Page
- **Route:** `/billing/:id`
- **Description:** Detailed view of a specific bill/invoice
- **Component:** `user/BillDetails.jsx`
- **URL:** `http://localhost:5173/billing/1` (example with ID)

### 8. Profile Page
- **Route:** `/profile`
- **Description:** Manage personal details and change password
- **Component:** `user/Profile.jsx`
- **URL:** `http://localhost:5173/profile`

### 9. Support / Contact Page
- **Route:** `/support`
- **Description:** Raise complaints and view ticket status
- **Component:** `user/Support.jsx`
- **URL:** `http://localhost:5173/support`

---

## 👨‍💼 Admin Side Pages (5 pages)

### 10. Admin Login Page
- **Route:** `/admin/login`
- **Description:** Login for administrators
- **Component:** `admin/AdminLogin.jsx`
- **URL:** `http://localhost:5173/admin/login`

### 11. Admin Dashboard
- **Route:** `/admin/dashboard`
- **Description:** Overview of users, plans, revenue, pending bills
- **Component:** `admin/Dashboard.jsx`
- **URL:** `http://localhost:5173/admin/dashboard`

### 12. Manage Users Page
- **Route:** `/admin/users`
- **Description:** Add, edit, delete, or deactivate users
- **Component:** `admin/ManageUsers.jsx`
- **URL:** `http://localhost:5173/admin/users`

### 13. Manage Plans Page
- **Route:** `/admin/plans`
- **Description:** Create, update, or delete telecom plans
- **Component:** `admin/ManagePlans.jsx`
- **URL:** `http://localhost:5173/admin/plans`

### 14. Manage Billing Page
- **Route:** `/admin/billing`
- **Description:** Generate monthly bills, update payments
- **Component:** `admin/ManageBilling.jsx`
- **URL:** `http://localhost:5173/admin/billing`

### 15. Reports Page
- **Route:** `/admin/reports`
- **Description:** Generate monthly revenue and usage reports
- **Component:** `admin/Reports.jsx`
- **URL:** `http://localhost:5173/admin/reports`

---

## 📊 Summary

- **Total Pages:** 14 pages
- **Public/User Pages:** 9 pages
- **Admin Pages:** 5 pages
- **All pages are currently public** - No authentication required

## 🔗 Quick Navigation

### User Routes
```
/                    → Home
/login               → User Login
/signup              → User Signup
/dashboard           → User Dashboard
/plans               → Plans Page
/billing             → Billing History
/billing/:id         → Bill Details
/profile             → User Profile
/support             → Support/Contact
```

### Admin Routes
```
/admin/login         → Admin Login
/admin/dashboard     → Admin Dashboard
/admin/users         → Manage Users
/admin/plans         → Manage Plans
/admin/billing       → Manage Billing
/admin/reports       → Reports
```

## 🚀 Access All Pages

All pages are accessible directly via their routes. No login redirects are active. You can navigate to any page using the URLs above.

