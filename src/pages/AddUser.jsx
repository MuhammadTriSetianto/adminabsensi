import { useState } from "react";
import axios from "axios";
import { X, User, Mail, Lock, AlertCircle, CheckCircle } from "lucide-react";
import Modal from "../components/Modal";

const AddUser = ({ isOpen, setIsOpen, refresh }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  /* ===== HANDLE INPUT ===== */
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    // Clear error saat user mulai mengetik
    if (error) setError(null);
  };

  /* ===== SUBMIT ===== */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    // Validasi password match
    if (form.password !== form.password_confirmation) {
      setError("Password dan konfirmasi password tidak cocok");
      setLoading(false);
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/api/register", form);

      // Show success
      setSuccess(true);

      // Reset form setelah delay
      setTimeout(() => {
        setForm({
          name: "",
          email: "",
          password: "",
          password_confirmation: "",
        });
        setIsOpen(false);
        setSuccess(false);

        // Optional refresh data parent
        if (refresh) refresh();
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message || "Gagal menambahkan user. Silakan coba lagi."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
      });
      setError(null);
      setSuccess(false);
      setIsOpen(false);
    }
  };

  return (
    <Modal isOpen={isOpen} setIsOpen={handleClose}>
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* HEADER */}
        <div className="bg-indigo-600 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
              <User size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Tambah User Baru</h2>
              <p className="text-indigo-100 text-sm">Lengkapi data user di bawah ini</p>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="px-6 py-6">
          {/* SUCCESS MESSAGE */}
          {success && (
            <div className="mb-4 flex items-center gap-3 bg-emerald-50 border-2 border-emerald-200 text-emerald-700 px-4 py-3 rounded-lg animate-in fade-in slide-in-from-top-2">
              <div className="flex-shrink-0">
                <CheckCircle size={20} className="text-emerald-600" />
              </div>
              <div>
                <p className="font-semibold text-sm">Berhasil!</p>
                <p className="text-xs">User berhasil ditambahkan</p>
              </div>
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-4 flex items-center gap-3 bg-rose-50 border-2 border-rose-200 text-rose-700 px-4 py-3 rounded-lg animate-in fade-in slide-in-from-top-2">
              <div className="flex-shrink-0">
                <AlertCircle size={20} className="text-rose-600" />
              </div>
              <div>
                <p className="font-semibold text-sm">Terjadi Kesalahan</p>
                <p className="text-xs">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* NAMA */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Nama Lengkap <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  name="name"
                  placeholder="Masukkan nama lengkap"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="contoh@email.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Minimal 8 karakter"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                  required
                  minLength={8}
                  disabled={loading}
                />
              </div>
            </div>

            {/* KONFIRMASI PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Konfirmasi Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="password"
                  name="password_confirmation"
                  placeholder="Ulangi password"
                  value={form.password_confirmation}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                  required
                  minLength={8}
                  disabled={loading}
                />
              </div>
            </div>

            {/* PASSWORD STRENGTH INDICATOR */}
            {form.password && (
              <div className="flex items-center gap-2 text-xs">
                <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      form.password.length < 8
                        ? "w-1/3 bg-rose-500"
                        : form.password.length < 12
                        ? "w-2/3 bg-amber-500"
                        : "w-full bg-emerald-500"
                    }`}
                  ></div>
                </div>
                <span
                  className={`font-medium ${
                    form.password.length < 8
                      ? "text-rose-600"
                      : form.password.length < 12
                      ? "text-amber-600"
                      : "text-emerald-600"
                  }`}
                >
                  {form.password.length < 8
                    ? "Lemah"
                    : form.password.length < 12
                    ? "Sedang"
                    : "Kuat"}
                </span>
              </div>
            )}

            {/* BUTTONS */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                disabled={loading}
                className="flex-1 px-4 py-3 text-white bg-white border-2 border-slate-200 font-semibold rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Batal
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Menyimpan...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    <span>Simpan User</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* FOOTER INFO */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200">
          <p className="text-xs text-slate-500 text-center">
            <span className="text-rose-500">*</span> Wajib diisi • Password minimal 8 karakter
          </p>
        </div>
      </div>
    </Modal>
  );
};

export default AddUser;