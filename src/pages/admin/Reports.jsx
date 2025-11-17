import { useState, useEffect } from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { analyticsApi, billsApi, plansApi, usersApi } from '../../api/mockApi';

const COLORS = ['#ec4899', '#ef4444', '#3b82f6', '#10b981', '#f59e0b'];

const Reports = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [revenueData, setRevenueData] = useState([]);
  const [planData, setPlanData] = useState([]);
  const [userGrowth, setUserGrowth] = useState([]);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const [revenue, planStats, users, bills] = await Promise.all([
        analyticsApi.getRevenue(),
        analyticsApi.getPlanStats(),
        usersApi.getAll(),
        billsApi.getAll(),
      ]);

      // Generate monthly revenue data (last 6 months)
      const monthlyRevenue = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const monthBills = bills.filter((b) => {
          const billDate = new Date(b.paidDate || b.createdAt);
          return (
            billDate.getMonth() === date.getMonth() &&
            billDate.getFullYear() === date.getFullYear() &&
            b.status === 'paid'
          );
        });
        monthlyRevenue.push({
          month: date.toLocaleString('default', { month: 'short' }),
          revenue: monthBills.reduce((sum, b) => sum + b.amount, 0),
        });
      }
      setRevenueData(monthlyRevenue);

      // Plan subscription data
      setPlanData(planStats);

      // User growth data (last 6 months)
      const userGrowthData = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        const monthUsers = users.filter((u) => {
          const userDate = new Date(u.createdAt);
          return (
            userDate.getMonth() <= date.getMonth() &&
            userDate.getFullYear() === date.getFullYear()
          );
        });
        userGrowthData.push({
          month: date.toLocaleString('default', { month: 'short' }),
          users: monthUsers.length,
        });
      }
      setUserGrowth(userGrowthData);
    } catch (error) {
      console.error('Error fetching reports:', error);
    } finally {
      setLoading(false);
    }
  };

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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics & Reports</h1>
              <p className="text-gray-600">Comprehensive insights into your business performance.</p>
            </div>

            <div className="space-y-6">
              {/* Revenue Chart */}
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Monthly Revenue</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#ec4899"
                      strokeWidth={2}
                      name="Revenue ($)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {/* Plan Subscriptions */}
                <div className="card">
                  <h2 className="text-xl font-semibold mb-4">Plan Subscriptions</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={planData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="subscribers" fill="#ec4899" name="Subscribers" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* User Growth */}
                <div className="card">
                  <h2 className="text-xl font-semibold mb-4">User Growth</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={userGrowth}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="users"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        name="Total Users"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Plan Distribution Pie Chart */}
              {planData.length > 0 && (
                <div className="card">
                  <h2 className="text-xl font-semibold mb-4">Plan Distribution</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={planData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="subscribers"
                      >
                        {planData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;

