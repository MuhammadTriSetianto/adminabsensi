    import { useState } from "react";
    import { MapPin, FileText, Map } from "lucide-react";
    import axios from "axios";
    import Modal from "../../components/Modal";

    const TambahProyekPage = ({ isOpen, setIsOpen }) => {
    const [formData, setFormData] = useState({
        nama_proyek: "",
        lokasi_proyek: "",
        deskripsi: "",
        log_proyek: "",
        lat_proyek: "",
    });

    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.nama_proyek.trim())
        newErrors.nama_proyek = "Nama proyek wajib diisi";
        else if (formData.nama_proyek.length > 50)
        newErrors.nama_proyek = "Maksimal 50 karakter";

        if (!formData.lokasi_proyek.trim())
        newErrors.lokasi_proyek = "Lokasi proyek wajib diisi";
        else if (formData.lokasi_proyek.length > 255)
        newErrors.lokasi_proyek = "Maksimal 255 karakter";

        if (!formData.deskripsi.trim())
        newErrors.deskripsi = "Deskripsi wajib diisi";
        else if (formData.deskripsi.length > 225)
        newErrors.deskripsi = "Maksimal 225 karakter";

        if (!formData.log_proyek)
        newErrors.log_proyek = "Longitude wajib diisi";
        else if (isNaN(formData.log_proyek))
        newErrors.log_proyek = "Harus berupa angka";

        if (!formData.lat_proyek)
        newErrors.lat_proyek = "Latitude wajib diisi";
        else if (isNaN(formData.lat_proyek))
        newErrors.lat_proyek = "Harus berupa angka";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  setIsSubmitting(true);

  try {
    const response = await axios.post(
      "http://127.0.0.1:8000/api/proyek",
      {
        nama_proyek: formData.nama_proyek,
        lokasi_proyek: formData.lokasi_proyek,
        deskripsi: formData.deskripsi,
        log_proyek: formData.log_proyek,
        lat_proyek: formData.lat_proyek,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log("Berhasil:", response.data);

    setFormData({
      nama_proyek: "",
      lokasi_proyek: "",
      deskripsi: "",
      log_proyek: "",
      lat_proyek: "",
    });

    setIsOpen(false);
  } catch (err) {
    console.error("Gagal submit:", err.response?.data || err);
  } finally {
    setIsSubmitting(false);
  }
};


    const handleGetCurrentLocation = () => {
        if (!navigator.geolocation) {
        alert("Geolocation tidak didukung browser");
        return;
        }

        navigator.geolocation.getCurrentPosition(
        (pos) => {
            setFormData((prev) => ({
            ...prev,
            lat_proyek: pos.coords.latitude.toString(),
            log_proyek: pos.coords.longitude.toString(),
            }));
        },
        () => alert("Gagal mengambil lokasi")
        );
    };

    return (
        <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
        <div className="space-y-6">
            
            <div>
            <h2 className="text-2xl font-bold text-gray-900">
                Tambah Proyek Baru
            </h2>
            <p className="text-sm text-gray-500 mt-1">
                Lengkapi informasi proyek di bawah ini
            </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
        
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                Nama Proyek <span className="text-red-500">*</span>
                </label>
                <input
                name="nama_proyek"
                value={formData.nama_proyek}
                onChange={handleChange}
                maxLength={50}
                placeholder="Masukkan nama proyek"
                className={`w-full px-4 py-2.5 rounded-lg border text-gray-800 focus:ring-2 focus:outline-none ${
                    errors.nama_proyek
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-amber-400"
                }`}
                />
                <div className="flex justify-between mt-1">
                <span className="text-xs text-red-500">
                    {errors.nama_proyek}
                </span>
                <span className="text-xs text-gray-400">
                    {formData.nama_proyek.length}/50
                </span>
                </div>
            </div>

            {/* LOKASI */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline w-4 h-4 mr-1 text-gray-500" />
                Lokasi Proyek <span className="text-red-500">*</span>
                </label>
                <input
                name="lokasi_proyek"
                value={formData.lokasi_proyek}
                onChange={handleChange}
                maxLength={255}
                placeholder="Jl. Sudirman No.123"
                className={`w-full px-4 py-2.5 rounded-lg border text-gray-800 focus:ring-2 focus:outline-none ${
                    errors.lokasi_proyek
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-amber-400"
                }`}
                />
                <span className="text-xs text-red-500 mt-1 block">
                {errors.lokasi_proyek}
                </span>
            </div>

            {/* DESKRIPSI */}
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="inline w-4 h-4 mr-1 text-gray-500" />
                Deskripsi <span className="text-red-500">*</span>
                </label>
                <textarea
                name="deskripsi"
                value={formData.deskripsi}
                onChange={handleChange}
                rows={4}
                maxLength={225}
                placeholder="Jelaskan detail proyek..."
                className={`w-full px-4 py-2.5 rounded-lg border text-gray-800 resize-none focus:ring-2 focus:outline-none ${
                    errors.deskripsi
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-amber-400"
                }`}
                />
                <div className="flex justify-between mt-1">
                <span className="text-xs text-red-500">
                    {errors.deskripsi}
                </span>
                <span className="text-xs text-gray-400">
                    {formData.deskripsi.length}/225
                </span>
                </div>
            </div>

            {/* KOORDINAT */}
            <div>
                <div className="flex justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                    <Map className="inline w-4 h-4 mr-1 text-gray-500" />
                    Koordinat Lokasi <span className="text-red-500">*</span>
                </label>
                <button
                    type="button"
                    onClick={handleGetCurrentLocation}
                    className="text-xs text-amber-600 hover:text-amber-700 font-medium underline"
                >
                    Gunakan lokasi saat ini
                </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                <input
                    name="lat_proyek"
                    value={formData.lat_proyek}
                    onChange={handleChange}
                    placeholder="Latitude"
                    className={`w-full px-4 py-2.5 rounded-lg border text-gray-800 focus:ring-2 focus:outline-none ${
                    errors.lat_proyek
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-300 focus:ring-amber-400"
                    }`}
                />
                <input
                    name="log_proyek"
                    value={formData.log_proyek}
                    onChange={handleChange}
                    placeholder="Longitude"
                    className={`w-full px-4 py-2.5 rounded-lg border text-gray-800 focus:ring-2 focus:outline-none ${
                    errors.log_proyek
                        ? "border-red-500 focus:ring-red-400"
                        : "border-gray-300 focus:ring-amber-400"
                    }`}
                />
                </div>

                <div className="grid grid-cols-2 gap-3 mt-1">
                <span className="text-xs text-red-500">
                    {errors.lat_proyek}
                </span>
                <span className="text-xs text-red-500">
                    {errors.log_proyek}
                </span>
                </div>
            </div>

            {/* BUTTON */}
            <div className="flex gap-3 pt-4">
                <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 border border-gray-300 text-white py-2.5 rounded-lg hover:bg-gray-50"
                >
                Batal
                </button>
                <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-amber-500 text-white py-2.5 rounded-lg hover:bg-amber-600 disabled:opacity-50"
                >
                {isSubmitting ? "Menyimpan..." : "Simpan Proyek"}
                </button>
            </div>
            </form>
        </div>
        </Modal>
    );
    };

    export default TambahProyekPage;
