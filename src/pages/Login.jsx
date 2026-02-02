    import { useState } from "react";
    import axios from "axios";
    import { useNavigate } from "react-router-dom";
    import { Eye, EyeOff, Lock, User, AlertCircle, HardHat, Building2, Shield, Clock, Award, Users } from "lucide-react";

    const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        pengguna: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [focusedField, setFocusedField] = useState(null);

    /* ===== HANDLE INPUT ===== */
    const handleChange = (e) => {
        setForm({
        ...form,
        [e.target.name]: e.target.value,
        });
        if (error) setError(null);
    };

    /* ===== LOGIN ===== */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
        const res = await axios.post("http://127.0.0.1:8000/api/login", form);

        if (res.data.success) {
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.data));
            navigate("/Dashboard");
        }
        } catch (err) {
        setError(err.response?.data?.message || "Login gagal");
        } finally {
        setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-screen flex bg-white">
        {/* Left Side - Hero Section */}
        <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 bg-black">
            {/* Construction Image Placeholder */}
            <div className="w-full h-full bg-zinc-800 relative">
                {/* Simulated construction site image with geometric patterns */}
                <div className="absolute inset-0 opacity-30">
                <div className="absolute top-0 left-0 w-full h-1/3 bg-zinc-700"></div>
                <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-zinc-600"></div>
                <div className="absolute top-1/4 right-0 w-1/2 h-1/2 bg-zinc-700"></div>
                </div>
                
                {/* Grid Pattern Overlay */}
                <div className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
                }}></div>
            </div>
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col justify-center gap-20 p-12 text-white w-full">
                  <div>
                <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center">
                    <HardHat className="w-7 h-7 text-black" />
                </div>
                <div>
                    <h1 className="text-2xl font-bold">ARMADITINDO</h1>
                    <p className="text-sm text-gray-300">Construction Management</p>
                </div>
                </div>
            </div>
            <div className="mb-12">
                <h2 className="text-5xl font-bold mb-6 leading-tight">
                Membangun Masa Depan<br />
                Bersama Teknologi
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-lg">
                Platform manajemen konstruksi terpadu untuk meningkatkan efisiensi proyek dan kolaborasi tim Anda.
                </p>
            
            </div>

          
            </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-2/5 flex items-center justify-center p-8 lg:p-12">
            <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="lg:hidden mb-8 text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-xl flex items-center justify-center mx-auto mb-3">
                <HardHat className="w-9 h-9 text-black" />
                </div>
                <h1 className="text-2xl font-bold text-black">BuildPro</h1>
                <p className="text-sm text-gray-600">Construction Management</p>
            </div>

            {/* Welcome Text */}
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-black mb-2">
                Selamat Datang Kembali
                </h2>
                <p className="text-gray-600">
                Masuk untuk mengakses dashboard manajemen proyek Anda
                </p>
            </div>

            {/* Error Alert */}
            {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg flex items-start gap-3 animate-shake">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                    <p className="text-sm font-medium text-red-800">{error}</p>
                </div>
                </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
                {/* Username Input */}
                <div>
                <label
                    htmlFor="pengguna"
                    className="block text-sm font-semibold text-black mb-2"
                >
                    Nama Pengguna
                </label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User
                        className={`w-5 h-5 transition-colors ${
                        focusedField === "pengguna"
                            ? "text-amber-500"
                            : "text-gray-400"
                        }`}
                    />
                    </div>
                    <input
                    id="pengguna"
                    type="text"
                    name="pengguna"
                    value={form.pengguna}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("pengguna")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Masukkan nama pengguna"
                    required
                    className="w-full pl-12 pr-4 py-3.5  bg-gray-50 border-2 border-gray-200 rounded-xl text-black placeholder-gray-400 focus:bg-white focus:border-amber-500 focus:outline-none transition-all"
                    />
                </div>
                </div>

            
                <div>
                <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-black mb-2"
                >
                    Kata Sandi
                </label>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock
                        className={`w-5 h-5 transition-colors ${
                        focusedField === "password"
                            ? "text-amber-500"
                            : "text-gray-400"
                        }`}
                    />
                    </div>
                    <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="Masukkan kata sandi"
                    required
                    className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-xl text-black placeholder-gray-400 focus:bg-white focus:border-amber-500 focus:outline-none transition-all"
                    />
                    <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-amber-500 transition-colors"
                    >
                    {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                    ) : (
                        <Eye className="w-5 h-5" />
                    )}
                    </button>
                </div>
                </div>

                {/* Remember & Forgot Password */}
                <div className="flex items-center justify-between pt-1">
                <label className="flex items-center cursor-pointer group">
                    <input
                    type="checkbox"
                    className="w-4 h-4 border-2 border-gray-300 rounded cursor-pointer accent-amber-500"
                    />
                    <span className="ml-2 text-sm text-gray-600 group-hover:text-black transition-colors">
                    Ingat saya
                    </span>
                </label>
             
                </div>

                {/* Submit Button */}
                <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-200 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed transition-all transform active:scale-98 shadow-lg shadow-amber-500/30"
                >
                {loading ? (
                    <span className="flex items-center justify-center gap-2">
                    <svg
                        className="animate-spin h-5 w-5 text-black"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        ></circle>
                        <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                    </svg>
                    Memproses...
                    </span>
                ) : (
                    "Masuk ke Dashboard"
                )}
                </button>

                {/* Divider */}
                <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
              
                </div>

         
            </form>

            {/* Trust Badges */}
            <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center justify-center gap-6 text-gray-400">
                <div className="flex flex-col items-center">
                    <Shield className="w-6 h-6 mb-1" />
                    <span className="text-xs">Aman</span>
                </div>
                <div className="flex flex-col items-center">
                    <Award className="w-6 h-6 mb-1" />
                    <span className="text-xs">Terpercaya</span>
                </div>
                <div className="flex flex-col items-center">
                    <Building2 className="w-6 h-6 mb-1" />
                    <span className="text-xs">Profesional</span>
                </div>
                </div>
            </div>
            </div>
        </div>

        <style jsx>{`
            @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
            }
            .animate-shake {
            animation: shake 0.4s ease-in-out;
            }
        `}</style>
        </div>
    );
    };

    export default Login;