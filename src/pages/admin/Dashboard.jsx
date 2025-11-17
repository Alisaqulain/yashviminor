import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import DashboardCard from '../../components/DashboardCard';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { analyticsApi } from '../../api/mockApi';

const AdminDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    revenue: { total: 0, monthly: 0 },
    users: { total: 0, active: 0 },
    plans: [],
  });

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const [revenue, userStats, planStats] = await Promise.all([
          analyticsApi.getRevenue(),
          analyticsApi.getUserStats(),
          analyticsApi.getPlanStats(),
        ]);
        setStats({
          revenue,
          users: userStats,
          plans: planStats,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <LoadingSkeleton type="card" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 lg:ml-64">
          <div className="p-4 sm:p-6 lg:p-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden mb-4 text-gray-600 hover:text-gray-800"
            >
              ☰ Menu
            </button>
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600">Overview of your telecom billing system</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <DashboardCard
                title="Total Revenue"
                value={`$${stats.revenue.total.toFixed(2)}`}
                icon="💰"
                subtitle="All time"
                color="green"
              />
              <DashboardCard
                title="Monthly Revenue"
                value={`$${stats.revenue.monthly.toFixed(2)}`}
                icon="📈"
                subtitle="This month"
                color="primary"
              />
              <DashboardCard
                title="Total Users"
                value={stats.users.total}
                icon="👥"
                subtitle={`${stats.users.active} active`}
                color="blue"
              />
              <DashboardCard
                title="Active Plans"
                value={stats.plans.length}
                icon="📦"
                subtitle="Available plans"
                color="purple"
              />
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Plan Subscriptions</h2>
                <div className="space-y-3">
                  {stats.plans.length > 0 ? (
                    stats.plans.map((plan, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                      >
                        <span className="font-semibold">{plan.name}</span>
                        <span className="text-primary-600 font-bold">
                          {plan.subscribers} subscribers
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-600 text-center py-4">No plan data available</p>
                  )}
                </div>
              </div>

              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                <div className="space-y-3">
                  <Link
                    to="/admin/users"
                    className="block p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                  >
                    <span className="font-semibold text-primary-700">Manage Users</span>
                    <p className="text-sm text-primary-600">View and manage all users</p>
                  </Link>
                  <Link
                    to="/admin/plans"
                    className="block p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <span className="font-semibold text-blue-700">Manage Plans</span>
                    <p className="text-sm text-blue-600">Create and edit subscription plans</p>
                  </Link>
                  <Link
                    to="/admin/reports"
                    className="block p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <span className="font-semibold text-green-700">View Reports</span>
                    <p className="text-sm text-green-600">Analytics and insights</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

