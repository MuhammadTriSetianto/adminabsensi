import React, { useEffect, useState } from 'react';
import { Bell, BellRing, Check, Trash2, Filter, Search, Mail, MailOpen, Clock, User, FolderKanban, X, Archive, CheckCheck, Star, StarOff } from 'lucide-react';
import axios from 'axios';

const NotificationsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getNotifications = async () => {
      try {
        setLoading(true);
        const response = await axios.get('http://127.0.0.1:8000/api/notifikasi');
        
   
        const data = response.data.data;
        console.log('Data notifikasi:', data);
        
        // Transform data dari database ke format yang dibutuhkan UI
        const transformedData = data.map(notif => ({
          ...notif,
          // Mapping field database ke field UI
          sender_name: notif.id_pengirim || 'System',
          sender_avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${notif.id_pengirim}`,
          proyek_name: notif.judul === 'Pengajuan Cuti' ? 'Manajemen Cuti' : 'Proyek Umum',
          priority: notif.status === 'belum_dibaca' ? 'high' : 'medium'
        }));
        
        setNotifications(transformedData);
        setError(null);
      } catch (err) {
        console.error('Error fetching notifications:', err);
        setError('Gagal memuat notifikasi. Silakan coba lagi.');
      } finally {
        setLoading(false);
      }
    };
    
    getNotifications();
  }, []);

  // Calculate stats
  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => n.status === 'belum_dibaca').length,
    today: notifications.filter(n => {
      const today = new Date().toDateString();
      const notifDate = new Date(n.created_at).toDateString();
      return today === notifDate;
    }).length
  };

  // Filter notifications
  const filteredNotifications = notifications.filter(notif => {
    const matchesSearch = 
      notif.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notif.isi.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notif.sender_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (notif.proyek_name && notif.proyek_name.toLowerCase().includes(searchQuery.toLowerCase()));

    let matchesFilter = true;
    if (selectedFilter === 'unread') matchesFilter = notif.status === 'belum_dibaca';
    if (selectedFilter === 'read') matchesFilter = notif.status === 'dibaca';
    if (selectedFilter === 'high') matchesFilter = notif.priority === 'high';

    return matchesSearch && matchesFilter;
  });

  // Helper function to format time
  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Baru saja';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit yang lalu`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} hari yang lalu`;
    
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };


  const markAsRead = async (id) => {
    try {
      await axios.put(`http://127.0.0.1:8000/api/notifikasi/${id}/read`
       );
      
    } catch (err) {
      console.error('Error marking as read:', err);
      alert('Gagal menandai notifikasi sebagai dibaca');
    }
  };

  // Mark all as read
  const markAllAsRead = async () => {
    try {
      // Update semua notifikasi yang belum dibaca
      const unreadNotifs = notifications.filter(n => n.status === 'belum_dibaca');
      
      await Promise.all(
        unreadNotifs.map(notif =>
          axios.put(`http://127.0.0.1:8000/api/notifikasi/${notif.id}/read`)
        )
      );
      
    } catch (err) {
      console.error('Error marking all as read:', err);
      alert('Gagal menandai semua notifikasi sebagai dibaca');
    }
  };

  // Delete notification
  const deleteNotification = async (id) => {
    try {
      const response = await axios.delete(`http://127.0.0.1:8000/api/notifikasi/${id}`
       );

    } catch (err) {
      console.error('Error deleting notification:', err);
      alert('Gagal menghapus notifikasi');
    }
  };

  // Delete selected notifications
  const deleteSelected = async () => {
    try {
      await Promise.all(
        selectedNotifications.map(id =>
          axios.delete(`http://127.0.0.1:8000/api/notifikasi/${id}`)

        ) 
      );
      
      setNotifications(notifications.filter(notif => !selectedNotifications.includes(notif.id)));
      setSelectedNotifications([]);
      setShowDeleteConfirm(false);
    } catch (err) {
      console.error('Error deleting notifications:', err);
      alert('Gagal menghapus notifikasi yang dipilih');
    }
  };

  // Toggle selection
  const toggleSelection = (id) => {
    if (selectedNotifications.includes(id)) {
      setSelectedNotifications(selectedNotifications.filter(nid => nid !== id));
    } else {
      setSelectedNotifications([...selectedNotifications, id]);
    }
  };

  // Select all
  const selectAll = () => {
    if (selectedNotifications.length === filteredNotifications.length) {
      setSelectedNotifications([]);
    } else {
      setSelectedNotifications(filteredNotifications.map(n => n.id));
    }
  };

  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Memuat notifikasi...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-8 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Terjadi Kesalahan</h3>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
          >
            Muat Ulang
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Bell className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-1">Notifikasi</h1>
                <p className="text-gray-600">Kelola semua notifikasi dan update proyek Anda</p>
              </div>
            </div>
            <div className="flex gap-3">
              {selectedNotifications.length > 0 && (
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-4 py-2.5 bg-red-50 text-red-600 border border-red-200 rounded-xl hover:bg-red-100 transition-all duration-200 flex items-center gap-2 shadow-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  Hapus ({selectedNotifications.length})
                </button>
              )}
              {stats.unread > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="px-4 py-2.5 bg-green-50 text-green-600 border border-green-200 rounded-xl hover:bg-green-100 transition-all duration-200 flex items-center gap-2 shadow-sm"
                >
                  <CheckCheck className="w-4 h-4" />
                  Tandai Semua Dibaca
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 font-medium">Total Notifikasi</span>
              <Mail className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-gray-800">{stats.total}</p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 font-medium">Belum Dibaca</span>
              <MailOpen className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex items-center gap-3">
              <p className="text-3xl font-bold text-gray-800">{stats.unread}</p>
              {stats.unread > 0 && (
                <span className="px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded-full animate-pulse">
                  Baru
                </span>
              )}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 font-medium">Hari Ini</span>
              <Clock className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-800">{stats.today}</p>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari notifikasi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
              />
            </div>
            
            <div className="flex gap-3">
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white cursor-pointer"
              >
                <option value="all">Semua Notifikasi</option>
                <option value="unread">Belum Dibaca</option>
                <option value="read">Sudah Dibaca</option>
                <option value="high">Prioritas Tinggi</option>
              </select>

              {filteredNotifications.length > 0 && (
                <button
                  onClick={selectAll}
                  className="px-4 py-3 bg-purple-50 text-purple-600 border border-purple-200 rounded-xl hover:bg-purple-100 transition-colors duration-200 font-medium whitespace-nowrap"
                >
                  {selectedNotifications.length === filteredNotifications.length ? 'Batal Pilih' : 'Pilih Semua'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Notifications List */}
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center border border-gray-100">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bell className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Tidak Ada Notifikasi</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              {searchQuery ? 'Tidak ditemukan notifikasi yang sesuai dengan pencarian Anda.' : 'Anda belum memiliki notifikasi saat ini.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((notif) => (
              <div
                key={notif.id}
                className={`bg-white rounded-2xl shadow-lg border transition-all duration-300 hover:shadow-xl ${
                  notif.status === 'belum_dibaca' 
                    ? 'border-purple-200 bg-gradient-to-r from-purple-50 to-white' 
                    : 'border-gray-100'
                } ${selectedNotifications.includes(notif.id) ? 'ring-2 ring-purple-500' : ''}`}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Checkbox */}
                    <div className="pt-1">
                      <input
                        type="checkbox"
                        checked={selectedNotifications.includes(notif.id)}
                        onChange={() => toggleSelection(notif.id)}
                        className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                      />
                    </div>

                    {/* Avatar */}
                    <div className="flex-shrink-0">
                      <img
                        src={notif.sender_avatar}
                        alt={notif.sender_name}
                        className="w-12 h-12 rounded-full border-2 border-purple-200"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800 mb-2">
                            {notif.judul}
                          </h3>
                          <div className="flex items-center gap-2 flex-wrap">
                            {notif.status === 'belum_dibaca' && (
                              <span className="px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full">
                                Baru
                              </span>
                            )}
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getPriorityColor(notif.priority)}`}>
                              {notif.priority === 'high' && '🔴 '}
                              {notif.priority === 'medium' && '🟡 '}
                              {notif.priority === 'low' && '🟢 '}
                              {notif.priority.charAt(0).toUpperCase() + notif.priority.slice(1)}
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          {notif.status === 'belum_dibaca' && (
                            <button
                              onClick={() => markAsRead(notif.id)}
                              className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors duration-200"
                              title="Tandai sudah dibaca"
                            >
                              <Check className="w-5 h-5" />
                            </button>
                          )}
                          <button
                            onClick={() => deleteNotification(notif.id)}
                            className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors duration-200"
                            title="Hapus notifikasi"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {notif.isi}
                      </p>

                      <div className="flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          <span>{notif.sender_name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FolderKanban className="w-4 h-4" />
                          <span>{notif.proyek_name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>{formatTime(notif.created_at)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>

              <h3 className="text-2xl font-bold text-gray-800 mb-3 text-center">
                Konfirmasi Hapus
              </h3>
              <p className="text-gray-600 text-center mb-8">
                Apakah Anda yakin ingin menghapus {selectedNotifications.length} notifikasi yang dipilih? Tindakan ini tidak dapat dibatalkan.
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors duration-200 font-medium"
                >
                  Batal
                </button>
                <button
                  onClick={deleteSelected}
                  className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors duration-200 font-medium"
                >
                  Hapus
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;