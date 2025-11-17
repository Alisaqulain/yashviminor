import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Public Pages
import Home from '../pages/Home';
import Login from '../pages/Login';
import Signup from '../pages/Signup';

// User Pages
import UserDashboard from '../pages/user/Dashboard';
import Plans from '../pages/user/Plans';
import Billing from '../pages/user/Billing';
import BillDetails from '../pages/user/BillDetails';
import Profile from '../pages/user/Profile';
import Support from '../pages/user/Support';

// Admin Pages
import AdminLogin from '../pages/admin/AdminLogin';
import AdminDashboard from '../pages/admin/Dashboard';
import AdminUsers from '../pages/admin/ManageUsers';
import AdminPlans from '../pages/admin/ManagePlans';
import AdminBilling from '../pages/admin/ManageBilling';
import AdminReports from '../pages/admin/Reports';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public / User Side Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/billing/:id" element={<BillDetails />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/support" element={<Support />} />

        {/* Admin Side Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/plans" element={<AdminPlans />} />
        <Route path="/admin/billing" element={<AdminBilling />} />
        <Route path="/admin/reports" element={<AdminReports />} />

        {/* Catch all */}
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
