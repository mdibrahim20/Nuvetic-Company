import React, { useState, useMemo } from "react";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { useUsers } from "../hooks/useApi";
import { usersAPI } from "../services/api";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  Save,
  UserCircle2,
  Mail,
  Shield,
  Calendar,
  Eye,
  EyeOff
} from "lucide-react";

/**
 * Admin Users Management Page
 * - View all users
 * - Create new users
 * - Edit existing users
 * - Delete users
 */

const AdminUsersPage = () => {
  const { data: apiUsers, loading, error, refetch } = useUsers();
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "user"
  });

  const users = apiUsers || [];

  const filteredUsers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return users;

    return users.filter(u => 
      u.name?.toLowerCase().includes(q) || 
      u.email?.toLowerCase().includes(q) ||
      u.role?.toLowerCase().includes(q)
    );
  }, [users, searchQuery]);

  const openCreateModal = () => {
    setEditingUser(null);
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "user"
    });
    setShowModal(true);
    setShowPassword(false);
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name || "",
      email: user.email || "",
      password: "",
      role: user.role || "user"
    });
    setShowModal(true);
    setShowPassword(false);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "user"
    });
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Name and email are required");
      return;
    }

    if (!editingUser && !formData.password.trim()) {
      alert("Password is required for new users");
      return;
    }

    try {
      setIsSaving(true);
      
      const userData = {
        name: formData.name,
        email: formData.email,
        role: formData.role
      };

      // Only include password if it's provided
      if (formData.password.trim()) {
        userData.password = formData.password;
      }

      if (editingUser) {
        await usersAPI.update(editingUser.id, userData);
        alert("User updated successfully!");
      } else {
        await usersAPI.create(userData);
        alert("User created successfully!");
      }

      await refetch();
      closeModal();
    } catch (err) {
      console.error("Save user error:", err);
      alert("Failed to save user: " + (err.message || "Unknown error"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (userId, userName) => {
    if (!confirm(`Are you sure you want to delete user "${userName}"?`)) {
      return;
    }

    try {
      await usersAPI.delete(userId);
      alert("User deleted successfully!");
      await refetch();
    } catch (err) {
      console.error("Delete user error:", err);
      alert("Failed to delete user: " + (err.message || "Unknown error"));
    }
  };

  const getRoleBadge = (role) => {
    const styles = {
      admin: "bg-purple-500/15 text-purple-300 border-purple-500/25",
      user: "bg-blue-500/15 text-blue-300 border-blue-500/25"
    };

    return styles[role] || styles.user;
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent" />
          <p className="text-slate-400 mt-4">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="text-center py-12 text-red-400">
          <p>Error loading users: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Users Management</h1>
          <p className="text-slate-400 mt-2">
            Manage user accounts and permissions
          </p>
        </div>

        <Button onClick={openCreateModal}>
          <Plus size={18} /> Create User
        </Button>
      </div>

      {/* Search */}
      <Card className="p-5 bg-black/30 border-white/10 mb-6">
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-950 border border-white/10">
          <Search size={16} className="text-slate-600" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent outline-none text-white placeholder:text-slate-600"
            placeholder="Search users by name, email, or role..."
          />
        </div>
      </Card>

      {/* Users Table */}
      <Card className="p-0 bg-black/30 border-white/10 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
          <div className="text-white font-bold">Users</div>
          <div className="text-slate-500 text-sm">{filteredUsers.length} users</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-950/60 border-b border-white/10">
              <tr className="text-slate-400 text-xs uppercase tracking-wider">
                <th className="px-5 py-3 font-semibold">User</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Created</th>
                <th className="px-5 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-white/5 hover:bg-white/5 transition">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                        {user.name?.charAt(0).toUpperCase() || 'U'}
                      </div>
                      <div>
                        <div className="text-white font-semibold">{user.name}</div>
                        <div className="text-slate-500 text-sm flex items-center gap-2 mt-1">
                          <Mail size={14} className="text-slate-600" />
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs ${getRoleBadge(user.role)}`}>
                      <Shield size={14} />
                      {user.role}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-300">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-600" />
                      {new Date(user.created_at).toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: '2-digit' 
                      })}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button 
                        variant="outline" 
                        className="px-3 py-2"
                        onClick={() => openEditModal(user)}
                      >
                        <Edit size={16} />
                      </Button>

                      <Button 
                        variant="outline" 
                        className="px-3 py-2 border-red-500/30 text-red-400 hover:bg-red-500/10"
                        onClick={() => handleDelete(user.id, user.name)}
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}

              {!filteredUsers.length && (
                <tr>
                  <td colSpan={4} className="px-5 py-10 text-center text-slate-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create/Edit User Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={closeModal} />
          
          <Card className="relative w-full max-w-md mx-4 bg-slate-900 border-white/10">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">
                  {editingUser ? "Edit User" : "Create User"}
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  {editingUser ? "Update user information" : "Add a new user to the system"}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="p-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-200"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Name *
                </label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email *
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Password {!editingUser && "*"}
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    placeholder={editingUser ? "Leave blank to keep current password" : "Enter password"}
                    required={!editingUser}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {editingUser && (
                  <p className="text-slate-500 text-xs mt-1">
                    Leave blank to keep the current password
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Role *
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-white focus:outline-none focus:border-indigo-500"
                  required
                >
                  <option value="user" className="bg-slate-950">User</option>
                  <option value="admin" className="bg-slate-950">Admin</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isSaving}
                  className="flex-1"
                >
                  {isSaving ? (
                    <>
                      <div className="inline-block animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={16} />
                      {editingUser ? "Update User" : "Create User"}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminUsersPage;
