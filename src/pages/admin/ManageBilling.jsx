import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import Table from '../../components/Table';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { billsApi, usersApi } from '../../api/mockApi';

const ManageBilling = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [bills, setBills] = useState([]);
  const [users, setUsers] = useState({});

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [billsData, usersData] = await Promise.all([
        billsApi.getAll(),
        usersApi.getAll(),
      ]);
      setBills(billsData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      
      const usersMap = {};
      usersData.forEach((user) => {
        usersMap[user.id] = user;
      });
      setUsers(usersMap);
    } catch (error) {
      toast.error('Failed to load billing data');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (billId, newStatus) => {
    try {
      await billsApi.update(billId, { status: newStatus });
      if (newStatus === 'paid') {
        await billsApi.update(billId, { paidDate: new Date().toISOString() });
      }
      toast.success('Bill status updated successfully');
      fetchData();
    } catch (error) {
      toast.error('Failed to update bill status');
    }
  };

  const headers = ['ID', 'User', 'Plan', 'Amount', 'Due Date', 'Status', 'Actions'];

  const renderRow = (bill) => (
    <>
      <td className="px-4 py-3">#{bill.id}</td>
      <td className="px-4 py-3">
        {users[bill.userId]?.name || `User #${bill.userId}`}
      </td>
      <td className="px-4 py-3">{bill.planName}</td>
      <td className="px-4 py-3 font-semibold">₹{bill.amount}</td>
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
        {bill.status === 'pending' && (
          <button
            onClick={() => handleStatusUpdate(bill.id, 'paid')}
            className="text-green-600 hover:text-green-700 font-semibold text-sm mr-3"
          >
            Mark Paid
          </button>
        )}
        {bill.status === 'paid' && (
          <button
            onClick={() => handleStatusUpdate(bill.id, 'pending')}
            className="text-yellow-600 hover:text-yellow-700 font-semibold text-sm"
          >
            Mark Pending
          </button>
        )}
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Billing</h1>
              <p className="text-gray-600">View and manage all bills and payments.</p>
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
    </div>
  );
};

export default ManageBilling;

