import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import MobileNav from '../../components/MobileNav';
import DashboardCard from '../../components/DashboardCard';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { useAuth } from '../../context/AuthContext';
import { plansApi, billsApi } from '../../api/mockApi';

const UserDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentPlan, setCurrentPlan] = useState(null);
  const [recentBills, setRecentBills] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (user?.planId) {
          const plan = await plansApi.getById(user.planId);
          setCurrentPlan(plan);
        }
        if (user?.id) {
          const bills = await billsApi.getAll(user.id);
          setRecentBills(bills.slice(0, 3));
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const getUsagePercentage = () => {
    // Mock usage data
    return Math.floor(Math.random() * 40) + 10;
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
            <div className="mb-6">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden mb-4 text-gray-600 hover:text-gray-800"
              >
                ☰ Menu
              </button>
              <h1 className="text-3xl font-bold text-gray-900">
                {user?.name ? `Welcome back, ${user.name}!` : 'User Dashboard'}
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <DashboardCard
                title="Current Plan"
                value={currentPlan?.name || 'No Plan'}
                icon="📦"
                subtitle={currentPlan ? `$${currentPlan.price}/month` : 'Subscribe to a plan'}
                color="primary"
              />
              <DashboardCard
                title="Data Usage"
                value={`${getUsagePercentage()}%`}
                icon="📊"
                subtitle={currentPlan ? `of ${currentPlan.data}` : 'No data available'}
                color="blue"
              />
              <DashboardCard
                title="Pending Bills"
                value={recentBills.filter(b => b.status === 'pending').length}
                icon="💳"
                subtitle="Bills to pay"
                color="secondary"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Current Plan Details</h2>
                {currentPlan ? (
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Plan:</span>
                      <span className="font-semibold">{currentPlan.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Price:</span>
                      <span className="font-semibold">${currentPlan.price}/month</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Data:</span>
                      <span className="font-semibold">{currentPlan.data}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Calls:</span>
                      <span className="font-semibold">{currentPlan.calls}</span>
                    </div>
                    <Link
                      to="/plans"
                      className="block mt-4 text-center btn-primary"
                    >
                      Change Plan
                    </Link>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600 mb-4">You haven't subscribed to any plan yet.</p>
                    <Link to="/plans" className="btn-primary">
                      Browse Plans
                    </Link>
                  </div>
                )}
              </div>

              <div className="card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">Recent Bills</h2>
                  <Link to="/billing" className="text-primary-600 hover:text-primary-700 text-sm">
                    View All
                  </Link>
                </div>
                {recentBills.length > 0 ? (
                  <div className="space-y-3">
                    {recentBills.map((bill) => (
                      <div
                        key={bill.id}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                      >
                        <div>
                          <p className="font-semibold">{bill.planName}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(bill.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${bill.amount}</p>
                          <span
                            className={`text-xs px-2 py-1 rounded ${
                              bill.status === 'paid'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {bill.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600 text-center py-4">No bills yet</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
};

export default UserDashboard;

