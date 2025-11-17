import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import MobileNav from '../../components/MobileNav';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { useAuth } from '../../context/AuthContext';
import { billsApi } from '../../api/mockApi';

const BillDetails = () => {
  const { id } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bill, setBill] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBill = async () => {
      setLoading(true);
      try {
        const data = await billsApi.getById(id);
        if (user?.id && data.userId !== user.id) {
          // Only check if user is logged in, otherwise allow access
          toast.error('Unauthorized access');
          return;
        }
        setBill(data);
      } catch (error) {
        toast.error('Failed to load bill details');
      } finally {
        setLoading(false);
      }
    };
    fetchBill();
  }, [id, user]);

  const handlePayBill = async () => {
    try {
      await billsApi.update(bill.id, {
        status: 'paid',
        paidDate: new Date().toISOString(),
      });
      setBill({ ...bill, status: 'paid', paidDate: new Date().toISOString() });
      toast.success('Bill paid successfully!');
    } catch (error) {
      toast.error('Failed to process payment');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <LoadingSkeleton />
      </div>
    );
  }

  if (!bill) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-center text-gray-600">Bill not found</p>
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
            <Link
              to="/billing"
              className="text-primary-600 hover:text-primary-700 mb-4 inline-block"
            >
              ← Back to Billing
            </Link>

            <div className="card max-w-3xl mx-auto">
              <div className="border-b border-gray-200 pb-6 mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Invoice Details</h1>
                <p className="text-gray-600">Bill ID: #{bill.id}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Bill To:</h3>
                  {user ? (
                    <>
                      <p className="text-gray-900">{user.name}</p>
                      <p className="text-gray-600">{user.email}</p>
                      <p className="text-gray-600">{user.phone}</p>
                    </>
                  ) : (
                    <p className="text-gray-600">Guest User</p>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">Bill Information:</h3>
                  <p className="text-gray-600">
                    <span className="font-semibold">Created:</span>{' '}
                    {new Date(bill.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-gray-600">
                    <span className="font-semibold">Due Date:</span>{' '}
                    {new Date(bill.dueDate).toLocaleDateString()}
                  </p>
                  {bill.paidDate && (
                    <p className="text-gray-600">
                      <span className="font-semibold">Paid Date:</span>{' '}
                      {new Date(bill.paidDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              </div>

              <div className="border-t border-b border-gray-200 py-6 mb-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{bill.planName}</h3>
                    <p className="text-gray-600">Monthly Subscription</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-primary-600">${bill.amount}</p>
                    <span
                      className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                        bill.status === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-yellow-100 text-yellow-700'
                      }`}
                    >
                      {bill.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <Link to="/billing" className="btn-secondary">
                  Back to Bills
                </Link>
                {bill.status === 'pending' && (
                  <button onClick={handlePayBill} className="btn-primary">
                    Pay Now
                  </button>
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

export default BillDetails;

