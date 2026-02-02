import { useEffect, useState } from "react";
import axios from "axios";
import { Search, Download, Calendar, TrendingUp, Users, X, AlertCircle } from "lucide-react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

/* ===== WARNA STATUS (SOLID COLORS) ===== */
const statusConfig = {
  hadir: {
    bg: "bg-emerald-500",
    light: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    label: "Hadir",
  },
  izin: {
    bg: "bg-yellow-500",
    light: "bg-blue-50",
    text: "text-blue-700",
    border: "border-blue-200",
    label: "Izin",
  },
  cuti: {
    bg: "bg-amber-500",
    light: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    label: "Cuti",
  },
  alpa: {
    bg: "bg-red-500",
    light: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    label: "Alpa",
  },
};

/* ===== LIST BULAN ===== */
const bulanList = [
  { value: 1, label: "Januari" },
  { value: 2, label: "Februari" },
  { value: 3, label: "Maret" },
  { value: 4, label: "April" },
  { value: 5, label: "Mei" },
  { value: 6, label: "Juni" },
  { value: 7, label: "Juli" },
  { value: 8, label: "Agustus" },
  { value: 9, label: "September" },
  { value: 10, label: "Oktober" },
  { value: 11, label: "November" },
  { value: 12, label: "Desember" },
];

/* ===== GENERATE TANGGAL (TANPA MINGGU) ===== */
const getTanggalBulan = (bulan, tahun) => {
  const list = [];
  const lastDay = new Date(tahun, bulan, 0).getDate();

  for (let d = 1; d <= lastDay; d++) {
    const date = new Date(tahun, bulan - 1, d);
    if (date.getDay() !== 0) list.push(d);
  }
  return list;
};

/* ===== NORMALISASI DATA ===== */
const normalizeAbsensi = (rows) => {
  const map = {};

  rows.forEach((row) => {
    const id = row.id_pegawai;

    if (!map[id]) {
      map[id] = {
        id_pegawai: row.id_pegawai,
        nama: row.pegawai?.name ?? "-",
        absensi: {},
      };
    }

    map[id].absensi[row.tanggal_absensi] =
      row.keterangan_absensi === "alpha"
        ? "alpa"
        : row.keterangan_absensi;
  });

  return Object.values(map);
};

const ViewAbsen = () => {
  const [data, setData] = useState([]);
  const [bulan, setBulan] = useState(new Date().getMonth() + 1);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [showLegend, setShowLegend] = useState(true);

  const tahun = new Date().getFullYear();
  const tanggalList = getTanggalBulan(bulan, tahun);

  /* ===== FETCH DATA ===== */
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          "http://127.0.0.1:8000/api/absen/user/all/bulan",
          { params: { bulan } }
        );

        setData(normalizeAbsensi(res.data.data || []));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [bulan]);

  /* ===== SEARCH ===== */
  const filteredData = data.filter(
    (item) =>
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id_pegawai.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* ===== HITUNG STATISTIK ===== */
  const getStatistik = () => {
    let totalHadir = 0;
    let totalIzin = 0;
    let totalCuti = 0;
    let totalAlpa = 0;

    filteredData.forEach((item) => {
      Object.values(item.absensi).forEach((status) => {
        if (status === "hadir") totalHadir++;
        else if (status === "izin") totalIzin++;
        else if (status === "cuti") totalCuti++;
        else if (status === "alpa") totalAlpa++;
      });
    });

    return { totalHadir, totalIzin, totalCuti, totalAlpa };
  };

  const stats = getStatistik();

  /* ===== EXPORT EXCEL + REKAP ===== */
  const exportExcel = () => {
    const sheetData = [];

    // HEADER
    const header = ["ID Pegawai", "Nama"];
    tanggalList.forEach((tgl) => header.push(tgl));
    header.push("Hadir", "Izin", "Cuti", "Alpa");
    sheetData.push(header);

    // DATA
    filteredData.forEach((item) => {
      let hadir = 0;
      let izin = 0;
      let cuti = 0;
      let alpa = 0;

      const row = [item.id_pegawai, item.nama];

      tanggalList.forEach((tgl) => {
        const key = `${tahun}-${String(bulan).padStart(2, "0")}-${String(
          tgl
        ).padStart(2, "0")}`;

        const status = item.absensi[key] ?? "";
        row.push(status);

        if (status === "hadir") hadir++;
        else if (status === "izin") izin++;
        else if (status === "cuti") cuti++;
        else if (status === "alpa") alpa++;
      });

      row.push(hadir, izin, cuti, alpa);
      sheetData.push(row);
    });

    const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Absensi");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    saveAs(
      new Blob([excelBuffer], { type: "application/octet-stream" }),
      `Laporan_Absensi_${bulanList.find((b) => b.value === bulan)?.label}_${tahun}.xlsx`
    );
  };

  if (loading) {
    return (
      <div className="h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-slate-600 font-medium">Memuat data absensi...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-50">
      {/* HEADER - FULL WIDTH */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                Laporan Absensi Bulanan
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <Calendar size={16} className="text-slate-400" />
                <p className="text-sm text-slate-500">
                  {bulanList.find((b) => b.value === bulan)?.label} {tahun} • 
                  <span className="font-semibold text-indigo-600 ml-1">
                    {filteredData.length} Pegawai
                  </span>
                </p>
              </div>
            </div>

            <button
              onClick={exportExcel}
              className="px-6 py-3 bg-emerald-600 text-white rounded-lg flex items-center gap-2 font-semibold hover:bg-emerald-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
            >
              <Download size={18} />
              Export Excel
            </button>
          </div>

          {/* FILTERS & SEARCH */}
          <div className="flex flex-wrap gap-3 items-center">
            {/* SEARCH */}
            <div className="relative flex-1 min-w-[300px] max-w-md">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                className="w-full pl-12 pr-10 py-3 bg-white border-2 border-slate-200 rounded-lg text-sm text-slate-700 placeholder-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none"
                placeholder="Cari nama atau ID pegawai..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* BULAN SELECTOR */}
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500 z-10" size={18} />
              <select
                value={bulan}
                onChange={(e) => setBulan(Number(e.target.value))}
                className="pl-10 pr-10 py-3 bg-white border-2 border-slate-200 rounded-lg text-sm font-medium text-slate-700 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all outline-none appearance-none cursor-pointer min-w-[160px]"
              >
                {bulanList.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>

            {/* TOGGLE LEGEND */}
            <button
              onClick={() => setShowLegend(!showLegend)}
              className="px-4 py-3 bg-white text-white border-2 border-slate-200 hover:border-slate-300  rounded-lg text-sm font-medium transition-all"
            >
              {showLegend ? "Sembunyikan" : "Tampilkan"} Status
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT AREA - FULL WIDTH WITH SCROLL */}
      <div className="flex-1 overflow-auto px-6 py-6">
        <div className="space-y-6">
          {/* STATISTIK CARDS - FULL WIDTH */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* HADIR */}
            <div className="bg-white border-2 border-emerald-200 rounded-xl shadow-sm p-6 hover:shadow-md transform hover:-translate-y-1 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-emerald-100 rounded-lg">
                  <TrendingUp size={24} className="text-emerald-600" />
                </div>
                <span className="text-3xl font-bold text-emerald-600">{stats.totalHadir}</span>
              </div>
              <p className="text-slate-600 text-sm font-semibold">Total Hadir</p>
              <div className="mt-2 h-1 bg-emerald-100 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-full"></div>
              </div>
            </div>

            {/* IZIN */}
            <div className="bg-white border-2 border-blue-200 rounded-xl shadow-sm p-6 hover:shadow-md transform hover:-translate-y-1 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Calendar size={24} className="text-blue-600" />
                </div>
                <span className="text-3xl font-bold text-blue-600">{stats.totalIzin}</span>
              </div>
              <p className="text-slate-600 text-sm font-semibold">Total Izin</p>
              <div className="mt-2 h-1 bg-blue-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full w-full"></div>
              </div>
            </div>

            <div className="bg-white border-2 border-amber-200 rounded-xl shadow-sm p-6 hover:shadow-md transform hover:-translate-y-1 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-amber-100 rounded-lg">
                  <Users size={24} className="text-amber-600" />
                </div>
                <span className="text-3xl font-bold text-amber-600">{stats.totalCuti}</span>
              </div>
              <p className="text-slate-600 text-sm font-semibold">Total Cuti</p>
              <div className="mt-2 h-1 bg-amber-100 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full w-full"></div>
              </div>
            </div>

            <div className="bg-white border-2 border-rose-200 rounded-xl shadow-sm p-6 hover:shadow-md transform hover:-translate-y-1 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-rose-100 rounded-lg">
                  <AlertCircle size={24} className="text-rose-600" />
                </div>
                <span className="text-3xl font-bold text-rose-600">{stats.totalAlpa}</span>
              </div>
              <p className="text-slate-600 text-sm font-semibold">Total Alpa</p>
              <div className="mt-2 h-1 bg-rose-100 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full w-full"></div>
              </div>
            </div>
          </div>

     
          {showLegend && (
            <div className="bg-white border-2 border-slate-200 rounded-xl shadow-sm p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-6 bg-indigo-600 rounded-full"></div>
                <h3 className="font-bold text-slate-800">Keterangan Status</h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(statusConfig).map(([key, config]) => (
                  <div
                    key={key}
                    className={`flex items-center gap-3 p-4 ${config.light} border-2 ${config.border} rounded-lg hover:shadow-md transition-all`}
                  >
                    <div className={`w-6 h-6 ${config.bg} rounded-full shadow-sm`}></div>
                    <span className={`font-semibold text-sm ${config.text}`}>
                      {config.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

      
          <div className="bg-white border-2 border-slate-200 rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    <th className="px-4 py-4 text-left font-semibold text-sm sticky left-0 bg-indigo-600 z-10">
                      No
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-sm sticky left-[60px] bg-indigo-600 z-10">
                      ID Pegawai
                    </th>
                    <th className="px-4 py-4 text-left font-semibold text-sm sticky left-[180px] bg-indigo-600 z-10 min-w-[220px]">
                      Nama Pegawai
                    </th>
                    {tanggalList.map((tgl) => {
                      const date = new Date(tahun, bulan - 1, tgl);
                      const dayName = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"][date.getDay()];
                      const isWeekend = date.getDay() === 6;
                      
                      return (
                        <th
                          key={tgl}
                          className={`px-3 py-4 text-center font-medium text-xs min-w-[50px] ${
                            isWeekend ? 'bg-indigo-700' : ''
                          }`}
                        >
                          <div className="flex flex-col items-center">
                            <span className="text-indigo-200 text-[10px] mb-1 font-normal">{dayName}</span>
                            <span className="font-bold">{tgl}</span>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredData.length > 0 ? (
                    filteredData.map((item, index) => (
                      <tr key={index} className="hover:bg-indigo-50 transition-colors group">
                        <td className="px-4 py-4 text-sm text-slate-600 font-medium sticky left-0 bg-white group-hover:bg-indigo-50 z-10 border-r border-slate-100">
                          {index + 1}
                        </td>
                        <td className="px-4 py-4 sticky left-[60px] bg-white group-hover:bg-indigo-50 z-10 border-r border-slate-100">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm">
                              {item.id_pegawai?.slice(0, 2).toUpperCase()}
                            </div>
                            <span className="font-semibold text-slate-700 text-sm">
                              {item.id_pegawai}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4 sticky left-[180px] bg-white group-hover:bg-indigo-50 z-10 border-r border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
                              {item.nama?.charAt(0).toUpperCase()}
                            </div>
                            <span className="font-semibold text-slate-800">
                              {item.nama}
                            </span>
                          </div>
                        </td>

                        {tanggalList.map((tgl) => {
                          const key = `${tahun}-${String(bulan).padStart(
                            2,
                            "0"
                          )}-${String(tgl).padStart(2, "0")}`;

                          const status = item.absensi[key];
                          const config = statusConfig[status];
                          const date = new Date(tahun, bulan - 1, tgl);
                          const isWeekend = date.getDay() === 6;

                          return (
                            <td 
                              key={tgl} 
                              className={`px-3 py-4 text-center ${
                                isWeekend ? 'bg-slate-50' : ''
                              }`}
                            >
                              <div className="flex items-center justify-center">
                                <div
                                  className={`w-7 h-7 rounded-full ${
                                    status ? config.bg : "bg-slate-200"
                                  } shadow-sm transform hover:scale-125 transition-all cursor-pointer`}
                                  title={config?.label ?? "Tidak ada data"}
                                />
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={tanggalList.length + 3} className="py-20">
                        <div className="text-center">
                          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Search size={40} className="text-slate-300" />
                          </div>
                          <p className="text-slate-500 font-medium">
                            Tidak ada data yang ditemukan
                          </p>
                          <p className="text-slate-400 text-sm mt-2">
                            Coba ubah pencarian atau filter bulan
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* FOOTER INFO */}
          <div className="text-center pb-4">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-slate-200 rounded-lg shadow-sm">
              <Users size={16} className="text-slate-400" />
              <p className="text-sm text-slate-600">
                Menampilkan data untuk{" "}
                <span className="font-bold text-indigo-600">
                  {filteredData.length} pegawai
                </span>{" "}
                pada bulan{" "}
                <span className="font-bold text-indigo-600">
                  {bulanList.find((b) => b.value === bulan)?.label} {tahun}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewAbsen;