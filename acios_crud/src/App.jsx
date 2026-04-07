import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import { Users, Info } from 'lucide-react';

const API_URL = 'http://localhost:3001/users';

const App = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setUsers(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch users. Is the backend running?');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addUser = async (userData) => {
    try {
      const response = await axios.post(API_URL, userData);
      setUsers([...users, response.data]);
    } catch (err) {
      setError('Failed to add user.');
      console.error(err);
    }
  };

  const updateUser = async (id, updatedData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedData);
      setUsers(users.map((user) => (user.id === id ? response.data : user)));
      setEditingUser(null);
    } catch (err) {
      setError('Failed to update user.');
      console.error(err);
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setUsers(users.filter((user) => user.id !== id));
    } catch (err) {
      setError('Failed to delete user.');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 selection:bg-blue-500/30">
      {/* Header */}
      <header className="border-b border-white/5 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
              <Users className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">UserSync</h1>
              <p className="text-xs text-slate-400 font-medium">React CRUD Explorer</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-400">
            <span className="text-blue-400">v1.0.0</span>
            <div className="h-4 w-px bg-white/10"></div>
            <a href="#" className="hover:text-white transition-colors">Documentation</a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10">
        {/* Error Alert */}
        {error && (
          <div className="mb-8 bg-red-500/10 border border-red-500/20 p-4 rounded-2xl flex items-center gap-3 text-red-400 animate-in fade-in slide-in-from-top-4">
            <Info className="w-5 h-5 flex-shrink-0" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Form */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <UserForm
              onAdd={addUser}
              onUpdate={updateUser}
              editingUser={editingUser}
              setEditingUser={setEditingUser}
            />
          </div>

          {/* Right: List */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                Current Users
                <span className="bg-white/10 text-xs font-semibold px-2 py-0.5 rounded-full text-slate-400">
                  {users.length}
                </span>
              </h2>
              <button 
                onClick={fetchUsers}
                className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
              >
                Refresh List
              </button>
            </div>
            <UserList
              users={users}
              onDelete={deleteUser}
              onEdit={setEditingUser}
              loading={loading}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-white/5 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>© 2026 UserSync Dashboard. Built with React, Vite & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;