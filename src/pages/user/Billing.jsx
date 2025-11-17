import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import MobileNav from '../../components/MobileNav';
import Table from '../../components/Table';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { useAuth } from '../../context/AuthContext';
import { billsApi } from '../../api/mockApi';

const Billing = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bills, setBills] = useState([]);
  const { user } = useAuth();

  useEffect(() => {
    const fetchBills = async () => {
      setLoading(true);
      try {
        if (user?.id) {
          const data = await billsApi.getAll(user.id);
          setBills(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
        }
      } catch (error) {
        console.error('Error fetching bills:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBills();
  }, [user]);

  const headers = ['Bill ID', 'Plan', 'Amount', 'Due Date', 'Status', 'Actions'];

  const renderRow = (bill) => (
    <>
      <td className="px-4 py-3">#{bill.id}</td>
      <td className="px-4 py-3">{bill.planName}</td>
      <td className="px-4 py-3 font-semibold">${bill.amount}</td>
      <td className="px-4 py-3">
        {new Date(bill.dueDate).toLocaleDateString()}
      </td>
      <td className="px-4 py-3">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            bill.status === 'paid'
              ? 'bg-green-100 text-green-700'
              : bill.status === 'pending'
              ? 'bg-yellow-100 text-yellow-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {bill.status.toUpperCase()}
        </span>
      </td>
      <td className="px-4 py-3">
        <Link
          to={`/billing/${bill.id}`}
          className="text-primary-600 hover:text-primary-700 font-semibold"
        >
          View Details
        </Link>
      </td>
    </>
  );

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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing History</h1>
              <p className="text-gray-600">View and manage all your bills.</p>
            </div>

            {loading ? (
              <LoadingSkeleton type="table" />
            ) : (
              <Table
                headers={headers}
                data={bills}
                renderRow={renderRow}
                emptyMessage="No bills found"
              />
            )}
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
};

export default Billing;

