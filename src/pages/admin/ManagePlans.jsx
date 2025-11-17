import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import Table from '../../components/Table';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import { plansApi } from '../../api/mockApi';

const planSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  price: z.number().min(0, 'Price must be positive'),
  data: z.string().min(1, 'Data is required'),
  calls: z.string().min(1, 'Calls is required'),
  sms: z.string().min(1, 'SMS is required'),
  validity: z.string().min(1, 'Validity is required'),
  features: z.string().optional(),
});

const ManagePlans = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(planSchema),
  });

  useEffect(() => {
    fetchPlans();
  }, []);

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

  const handleCreate = () => {
    setEditingPlan(null);
    reset();
    setShowModal(true);
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan);
    reset({
      name: plan.name,
      price: plan.price,
      data: plan.data,
      calls: plan.calls,
      sms: plan.sms,
      validity: plan.validity,
      features: plan.features?.join(', ') || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this plan?')) return;
    setActionLoading(true);
    try {
      await plansApi.delete(id);
      toast.success('Plan deleted successfully');
      fetchPlans();
    } catch (error) {
      toast.error('Failed to delete plan');
    } finally {
      setActionLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setActionLoading(true);
    try {
      const planData = {
        ...data,
        price: parseFloat(data.price),
        features: data.features ? data.features.split(',').map((f) => f.trim()) : [],
      };

      if (editingPlan) {
        await plansApi.update(editingPlan.id, planData);
        toast.success('Plan updated successfully');
      } else {
        await plansApi.create(planData);
        toast.success('Plan created successfully');
      }
      setShowModal(false);
      fetchPlans();
      reset();
    } catch (error) {
      toast.error(error.message || 'Operation failed');
    } finally {
      setActionLoading(false);
    }
  };

  const headers = ['ID', 'Name', 'Price', 'Data', 'Calls', 'SMS', 'Actions'];

  const renderRow = (plan) => (
    <>
      <td className="px-4 py-3">#{plan.id}</td>
      <td className="px-4 py-3 font-semibold">{plan.name}</td>
      <td className="px-4 py-3">${plan.price}</td>
      <td className="px-4 py-3">{plan.data}</td>
      <td className="px-4 py-3">{plan.calls}</td>
      <td className="px-4 py-3">{plan.sms}</td>
      <td className="px-4 py-3">
        <div className="flex gap-2">
          <button
            onClick={() => handleEdit(plan)}
            className="text-primary-600 hover:text-primary-700 font-semibold text-sm"
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(plan.id)}
            className="text-red-600 hover:text-red-700 font-semibold text-sm"
          >
            Delete
          </button>
        </div>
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
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Plans</h1>
                <p className="text-gray-600">Create and manage subscription plans.</p>
              </div>
              <button onClick={handleCreate} className="btn-primary">
                + Add Plan
              </button>
            </div>

            {loading ? (
              <LoadingSkeleton type="table" />
            ) : (
              <Table
                headers={headers}
                data={plans}
                renderRow={renderRow}
                emptyMessage="No plans found"
              />
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="card max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">
              {editingPlan ? 'Edit Plan' : 'Create Plan'}
            </h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Plan Name
                </label>
                <input
                  type="text"
                  {...register('name')}
                  className="input-field"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Price ($)
                </label>
                <input
                  type="number"
                  step="0.01"
                  {...register('price', { valueAsNumber: true })}
                  className="input-field"
                />
                {errors.price && (
                  <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Data
                  </label>
                  <input
                    type="text"
                    {...register('data')}
                    className="input-field"
                    placeholder="e.g., 10 GB"
                  />
                  {errors.data && (
                    <p className="text-red-500 text-sm mt-1">{errors.data.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Validity
                  </label>
                  <input
                    type="text"
                    {...register('validity')}
                    className="input-field"
                    placeholder="e.g., 30 days"
                  />
                  {errors.validity && (
                    <p className="text-red-500 text-sm mt-1">{errors.validity.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Calls
                  </label>
                  <input
                    type="text"
                    {...register('calls')}
                    className="input-field"
                    placeholder="e.g., Unlimited"
                  />
                  {errors.calls && (
                    <p className="text-red-500 text-sm mt-1">{errors.calls.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SMS
                  </label>
                  <input
                    type="text"
                    {...register('sms')}
                    className="input-field"
                    placeholder="e.g., Unlimited"
                  />
                  {errors.sms && (
                    <p className="text-red-500 text-sm mt-1">{errors.sms.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Features (comma-separated)
                </label>
                <input
                  type="text"
                  {...register('features')}
                  className="input-field"
                  placeholder="e.g., 5G Support, Hotspot"
                />
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="flex-1 btn-primary disabled:opacity-50"
                >
                  {actionLoading ? 'Saving...' : editingPlan ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagePlans;

