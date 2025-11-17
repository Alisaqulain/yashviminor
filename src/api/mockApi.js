// Mock API using localStorage

// Initialize default data
const initializeData = () => {
  if (!localStorage.getItem('users')) {
    const defaultUsers = [
      {
        id: 1,
        name: 'Admin User',
        email: 'admin@telecom.com',
        phone: '+1234567890',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString(),
      },
      {
        id: 2,
        name: 'John Doe',
        email: 'user@example.com',
        phone: '+1234567891',
        password: 'user123',
        role: 'user',
        planId: 1,
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
  }

  if (!localStorage.getItem('plans')) {
    const defaultPlans = [
      {
        id: 1,
        name: 'Basic Plan',
        price: 29.99,
        data: '10 GB',
        calls: 'Unlimited',
        sms: 'Unlimited',
        validity: '30 days',
        features: ['10GB Data', 'Unlimited Calls', 'Unlimited SMS'],
      },
      {
        id: 2,
        name: 'Standard Plan',
        price: 49.99,
        data: '25 GB',
        calls: 'Unlimited',
        sms: 'Unlimited',
        validity: '30 days',
        features: ['25GB Data', 'Unlimited Calls', 'Unlimited SMS', '5G Support'],
      },
      {
        id: 3,
        name: 'Premium Plan',
        price: 79.99,
        data: '50 GB',
        calls: 'Unlimited',
        sms: 'Unlimited',
        validity: '30 days',
        features: ['50GB Data', 'Unlimited Calls', 'Unlimited SMS', '5G Support', 'Hotspot'],
      },
    ];
    localStorage.setItem('plans', JSON.stringify(defaultPlans));
  }

  if (!localStorage.getItem('bills')) {
    const defaultBills = [
      {
        id: 1,
        userId: 2,
        planId: 1,
        planName: 'Basic Plan',
        amount: 29.99,
        status: 'paid',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        paidDate: new Date().toISOString(),
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 2,
        userId: 2,
        planId: 1,
        planName: 'Basic Plan',
        amount: 29.99,
        status: 'pending',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem('bills', JSON.stringify(defaultBills));
  }

  if (!localStorage.getItem('tickets')) {
    localStorage.setItem('tickets', JSON.stringify([]));
  }
};

initializeData();

// Auth API
export const authApi = {
  signup: async (userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find((u) => u.email === userData.email);
    if (existingUser) {
      throw new Error('Email already exists');
    }
    const newUser = {
      id: users.length + 1,
      ...userData,
      role: 'user',
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return { user: newUser, token: `token_${newUser.id}` };
  },

  login: async (email, password, isAdmin = false) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      throw new Error('Invalid credentials');
    }
    if (isAdmin && user.role !== 'admin') {
      throw new Error('Admin access required');
    }
    return { user, token: `token_${user.id}` };
  },
};

// Users API
export const usersApi = {
  getAll: async () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.filter((u) => u.role === 'user');
  },

  getById: async (id) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return users.find((u) => u.id === parseInt(id));
  },

  create: async (userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const newUser = {
      id: users.length + 1,
      ...userData,
      role: 'user',
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
  },

  update: async (id, userData) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex((u) => u.id === parseInt(id));
    if (index === -1) throw new Error('User not found');
    users[index] = { ...users[index], ...userData };
    localStorage.setItem('users', JSON.stringify(users));
    return users[index];
  },

  delete: async (id) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const filtered = users.filter((u) => u.id !== parseInt(id));
    localStorage.setItem('users', JSON.stringify(filtered));
    return { success: true };
  },
};

// Plans API
export const plansApi = {
  getAll: async () => {
    return JSON.parse(localStorage.getItem('plans') || '[]');
  },

  getById: async (id) => {
    const plans = JSON.parse(localStorage.getItem('plans') || '[]');
    return plans.find((p) => p.id === parseInt(id));
  },

  create: async (planData) => {
    const plans = JSON.parse(localStorage.getItem('plans') || '[]');
    const newPlan = {
      id: plans.length + 1,
      ...planData,
    };
    plans.push(newPlan);
    localStorage.setItem('plans', JSON.stringify(plans));
    return newPlan;
  },

  update: async (id, planData) => {
    const plans = JSON.parse(localStorage.getItem('plans') || '[]');
    const index = plans.findIndex((p) => p.id === parseInt(id));
    if (index === -1) throw new Error('Plan not found');
    plans[index] = { ...plans[index], ...planData };
    localStorage.setItem('plans', JSON.stringify(plans));
    return plans[index];
  },

  delete: async (id) => {
    const plans = JSON.parse(localStorage.getItem('plans') || '[]');
    const filtered = plans.filter((p) => p.id !== parseInt(id));
    localStorage.setItem('plans', JSON.stringify(filtered));
    return { success: true };
  },
};

// Bills API
export const billsApi = {
  getAll: async (userId = null) => {
    const bills = JSON.parse(localStorage.getItem('bills') || '[]');
    if (userId) {
      return bills.filter((b) => b.userId === parseInt(userId));
    }
    return bills;
  },

  getById: async (id) => {
    const bills = JSON.parse(localStorage.getItem('bills') || '[]');
    return bills.find((b) => b.id === parseInt(id));
  },

  create: async (billData) => {
    const bills = JSON.parse(localStorage.getItem('bills') || '[]');
    const newBill = {
      id: bills.length + 1,
      ...billData,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    bills.push(newBill);
    localStorage.setItem('bills', JSON.stringify(bills));
    return newBill;
  },

  update: async (id, billData) => {
    const bills = JSON.parse(localStorage.getItem('bills') || '[]');
    const index = bills.findIndex((b) => b.id === parseInt(id));
    if (index === -1) throw new Error('Bill not found');
    bills[index] = { ...bills[index], ...billData };
    localStorage.setItem('bills', JSON.stringify(bills));
    return bills[index];
  },
};

// Tickets API
export const ticketsApi = {
  create: async (ticketData) => {
    const tickets = JSON.parse(localStorage.getItem('tickets') || '[]');
    const newTicket = {
      id: tickets.length + 1,
      ...ticketData,
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    tickets.push(newTicket);
    localStorage.setItem('tickets', JSON.stringify(tickets));
    return newTicket;
  },
};

// Analytics API
export const analyticsApi = {
  getRevenue: async () => {
    const bills = JSON.parse(localStorage.getItem('bills') || '[]');
    const paidBills = bills.filter((b) => b.status === 'paid');
    return {
      total: paidBills.reduce((sum, b) => sum + b.amount, 0),
      monthly: paidBills
        .filter((b) => {
          const billDate = new Date(b.paidDate || b.createdAt);
          const now = new Date();
          return billDate.getMonth() === now.getMonth() && billDate.getFullYear() === now.getFullYear();
        })
        .reduce((sum, b) => sum + b.amount, 0),
    };
  },

  getUserStats: async () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return {
      total: users.filter((u) => u.role === 'user').length,
      active: users.filter((u) => u.role === 'user' && u.planId).length,
    };
  },

  getPlanStats: async () => {
    const plans = JSON.parse(localStorage.getItem('plans') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    return plans.map((plan) => ({
      name: plan.name,
      subscribers: users.filter((u) => u.planId === plan.id).length,
    }));
  },
};

