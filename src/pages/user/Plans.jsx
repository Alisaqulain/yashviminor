import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import MobileNav from '../../components/MobileNav';
import PlanCard from '../../components/PlanCard';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { useAuth } from '../../context/AuthContext';
import { plansApi, billsApi, usersApi } from '../../api/mockApi';

const Plans = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState([]);
  const { user, updateUser } = useAuth();

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      try {
        const data = await plansApi.getAll();
        setPlans(data);
      } catch (error) {
        toast.error('Failed to load plans');
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleSubscribe = async (planId) => {
    if (!user?.id) {
      toast.error('Please login to subscribe to a plan');
      return;
    }
    try {
      // Update user plan
      await usersApi.update(user.id, { planId });
      updateUser({ ...user, planId });

      // Create a bill for the subscription
      const plan = await plansApi.getById(planId);
      await billsApi.create({
        userId: user.id,
        planId: plan.id,
        planName: plan.name,
        amount: plan.price,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      });

      toast.success(`Successfully subscribed to ${plan.name}!`);
    } catch (error) {
      toast.error('Failed to subscribe. Please try again.');
    }
  };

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
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Choose Your Plan</h1>
              <p className="text-gray-600">Select the perfect plan that fits your needs.</p>
            </div>

            {loading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <LoadingSkeleton key={i} type="card" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {plans.map((plan) => (
                  <PlanCard
                    key={plan.id}
                    plan={plan}
                    onSubscribe={handleSubscribe}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
};

export default Plans;

