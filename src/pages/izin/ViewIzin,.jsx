    import { useEffect, useState } from "react";
    import axios from "axios";
    import { FileText, Calendar, User, Clock, CheckCircle, XCircle } from "lucide-react";

    const ViewIzin = () => {
    const [suratIzin, setSuratIzin] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [processingId, setProcessingId] = useState(null);
    const [filterStatus, setFilterStatus] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
        getSuratIzin();
    }, []);

    const getSuratIzin = async () => {
        try {
        setLoading(true);
        const response = await axios.get('http://127.0.0.1:8000/api/izin');
        const data = response.data.data;
        console.log(data);
        setSuratIzin(data);
        setError(null);
        } catch (error) {
        console.log(error);
        setError("Gagal mengambil data izin");
        } finally {
        setLoading(false);
        }
    };

    const handleApprove = async (id) => {
        if (!window.confirm("Apakah Anda yakin ingin menyetujui izin ini?")) return;
        
        try {
        setProcessingId(id);
        await axios.put(`http://127.0.0.1:8000/api/izin/${id}/disetujui`);
        alert("Izin berhasil disetujui!");
        getSuratIzin();
        } catch (error) {
        console.log(error);
        alert("Gagal menyetujui izin");
        } finally {
        setProcessingId(null);
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm("Apakah Anda yakin ingin menolak izin ini?")) return;
        
        try {
        setProcessingId(id);
        await axios.put(`http://127.0.0.1:8000/api/izin/${id}/ditolak`);
        alert("Izin berhasil ditolak!");
        getSuratIzin();
        } catch (error) {
        console.log(error);
        alert("Gagal menolak izin");
        } finally {
        setProcessingId(null);
        }
    };

    const getStatusBadge = (status) => {
        const statusConfig = {
        proses: { bg: "bg-yellow-100", text: "text-yellow-700", label: "Proses", icon: "⏳" },
        disetujui: { bg: "bg-green-100", text: "text-green-700", label: "Disetujui", icon: "✓" },
        ditolak: { bg: "bg-red-100", text: "text-red-700", label: "Ditolak", icon: "✕" },
        };
        const config = statusConfig[status] || statusConfig.proses;
        return (
        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
            <span>{config.icon}</span>
            {config.label}
        </span>
        );
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
        });
    };

    const calculateDuration = (start, end) => {
        const startDate = new Date(start);
        const endDate = new Date(end);
        const diffTime = Math.abs(endDate - startDate);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        return diffDays;
    };

    const filteredData = suratIzin.filter((izin) => {
        const matchStatus = filterStatus === "all" || izin.status_izin === filterStatus;
        const matchSearch = 
        izin.subjek_izin?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        izin.keterangan_izin?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        izin.pegawai?.id_pegawai?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchStatus && matchSearch;
    });

    if (loading) {
        return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Memuat data izin...</p>
            </div>
        </div>
        );
    }

    if (error) {
        return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Terjadi Kesalahan</h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
                onClick={getSuratIzin}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all duration-200"
            >
                Coba Lagi
            </button>
            </div>
        </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">Manajemen Cuti</h1>
            <p className="text-gray-600 text-sm md:text-base">Kelola dan pantau pengajuan cuti karyawan</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
            <div className="bg-white rounded-xl p-4 border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-gray-600 text-xs md:text-sm font-medium mb-1">Total Cuti</p>
                <p className="text-2xl md:text-3xl font-bold text-gray-800">{suratIzin.length}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border-l-4 border-yellow-500 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-gray-600 text-xs md:text-sm font-medium mb-1">Proses</p>
                <p className="text-2xl md:text-3xl font-bold text-yellow-600">
                {suratIzin.filter((i) => i.status_izin === "proses").length}
                </p>
            </div>
            <div className="bg-white rounded-xl p-4 border-l-4 border-green-500 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-gray-600 text-xs md:text-sm font-medium mb-1">Disetujui</p>
                <p className="text-2xl md:text-3xl font-bold text-green-600">
                {suratIzin.filter((i) => i.status_izin === "disetujui").length}
                </p>
            </div>
            <div className="bg-white rounded-xl p-4 border-l-4 border-red-500 shadow-sm hover:shadow-md transition-shadow">
                <p className="text-gray-600 text-xs md:text-sm font-medium mb-1">Ditolak</p>
                <p className="text-2xl md:text-3xl font-bold text-red-600">
                {suratIzin.filter((i) => i.status_izin === "ditolak").length}
                </p>
            </div>
            </div>

            {/* Filter & Search */}
            <div className="bg-white rounded-xl shadow-sm p-4 md:p-5 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                <input
                    type="text"
                    placeholder="Cari subjek, keterangan, atau ID karyawan..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border text-black border-gray-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all text-sm"
                />
                <svg
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                </div>

                {/* Filter Buttons */}
                <div className="flex gap-2 overflow-x-auto">
                {[
                    { value: "all", label: "Semua" },
                    { value: "proses", label: "Proses" },
                    { value: "disetujui", label: "Disetujui" },
                    { value: "ditolak", label: "Ditolak" }
                ].map((status) => (
                    <button
                    key={status.value}
                    onClick={() => setFilterStatus(status.value)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-all ${
                        filterStatus === status.value
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                    >
                    {status.label}
                    </button>
                ))}
                </div>
            </div>
            </div>

            {/* Cards Grid */}
            {filteredData.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">Tidak Ada Data</h3>
                <p className="text-gray-600">Tidak ada pengajuan izin yang sesuai dengan filter Anda</p>
            </div>
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {filteredData.map((izin) => (
                <div
                    key={izin.id_izin}
                    className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
                >
                    {/* Card Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                        <p className="text-xs opacity-90 mb-0.5">ID Izin</p>
                        <p className="font-bold text-lg">IZ-{String(izin.id_izin).padStart(3, '0')}</p>
                        </div>
                        {getStatusBadge(izin.status_izin)}
                    </div>
                    <div className="flex items-center gap-2 text-sm opacity-95">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                        <span>Karyawan: {izin.pegawai.id_pegawai}</span>
                    </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-4">
                    <h3 className="font-bold text-gray-800 text-base mb-2 line-clamp-2">
                        {izin.subjek_izin}
                    </h3>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                        {izin.keterangan_izin}
                    </p>

                    {/* Duration Badge */}
                    <div className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold mb-3">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                        {calculateDuration(izin.tanggal_mulai, izin.tanggal_selesai)} hari
                    </div>

                    {/* Tanggal */}
                    <div className="bg-gray-50 rounded-lg p-3 mb-4">
                        <div className="flex items-center justify-between text-sm">
                        <div className="flex-1">
                            <p className="text-gray-500 text-xs mb-1">Mulai</p>
                            <p className="font-semibold text-gray-800">{formatDate(izin.tanggal_mulai)}</p>
                        </div>
                        <svg className="w-5 h-5 text-gray-400 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                        <div className="flex-1 text-right">
                            <p className="text-gray-500 text-xs mb-1">Selesai</p>
                            <p className="font-semibold text-gray-800">{formatDate(izin.tanggal_selesai)}</p>
                        </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="space-y-2">
                        <a
                        href={`http://127.0.0.1:8000/storage/${izin.surat_izin}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full bg-blue-600 text-white text-center py-2.5 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-sm"
                        >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span className="text-white">Lihat Surat</span>
                        </a>
                        
                        {izin.status_izin === "proses" && (
                        <div className="flex gap-2">
                            <button
                            onClick={() => handleApprove(izin.id_izin)}
                            disabled={processingId === izin.id_izin}
                            className="flex-1 bg-green-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-1.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Setujui
                            </button>
                            <button
                            onClick={() => handleReject(izin.id_izin)}
                            disabled={processingId === izin.id_izin}
                            className="flex-1 bg-red-600 text-white py-2.5 px-4 rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-1.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Tolak
                            </button>
                        </div>
                        )}
                    </div>
                    </div>
                </div>
                ))}
            </div>
            )}
        </div>
        </div>
    );
    };

    export default ViewIzin;