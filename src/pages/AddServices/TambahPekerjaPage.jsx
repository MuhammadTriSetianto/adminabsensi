import { useState, useEffect } from "react";
import { User, Briefcase, FolderKanban } from "lucide-react";
import Modal from "../../components/Modal";
import axios from "axios";

const TambahPekerjaPage = ({ isOpen, setIsOpen }) => {
  const [formData, setFormData] = useState({
    id_pegawai: "",
    id_proyek: "",
    jabatan: "pekerja",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [pegawaiList, setPegawaiList] = useState([]);
  const [proyekList, setProyekList] = useState([]);
  const [isLoadingPegawai, setIsLoadingPegawai] = useState(false);
  const [isLoadingProyek, setIsLoadingProyek] = useState(false);


  useEffect(() => {
    if (isOpen) {
      setFormData({
        id_pegawai: "",
        id_proyek: "",
        jabatan: "pekerja",
      });
      setErrors({});
      fetchPegawai();
      fetchProyek();
    }
  }, [isOpen]);

  const fetchPegawai = async () => {
    setIsLoadingPegawai(true);
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/users");
      const data = res.data.data
      console.log(data);
      setPegawaiList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingPegawai(false);
    }
  };

  const fetchProyek = async () => {
    setIsLoadingProyek(true);
    try {
      const res = await axios.get("http://127.0.0.1:8000/api/proyek");
      const data = res.data.data
        console.log(data);
      setProyekList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingProyek(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.id_pegawai)
      newErrors.id_pegawai = "Pegawai wajib dipilih";
    if (!formData.id_proyek)
      newErrors.id_proyek = "Proyek wajib dipilih";
    if (!formData.jabatan.trim())
      newErrors.jabatan = "Jabatan wajib diisi";
    else if (formData.jabatan.length > 20)
      newErrors.jabatan = "Maksimal 20 karakter";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  setIsSubmitting(true);
console.log(formData);
  try {
    await axios.post(
      "http://127.0.0.1:8000/api/usersproyek",
      formData, 
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    setIsOpen(false);
  } catch (err) {
    console.error("Gagal submit:", err.response?.data || err);
  } finally {
    setIsSubmitting(false);
  }
};


  return (
    <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
      <div className="space-y-6">
        {/* HEADER */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Tambah Pekerja ke Proyek
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Assign pegawai ke proyek yang sedang berjalan
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <User className="inline w-4 h-4 mr-1 text-gray-500" />
              Pegawai <span className="text-red-500">*</span>
            </label>

            <select
                name="id_pegawai"
                value={formData.id_pegawai}
                onChange={handleChange}
                disabled={isLoadingPegawai}
                className={`w-full px-4 py-2.5 rounded-lg border bg-white focus:ring-2 focus:outline-none ${
                    errors.id_pegawai
                    ? "border-red-500 focus:ring-red-400"
                    : "border-gray-300 focus:ring-amber-400"
                }`}
                style={{ color: "black" }}
                >
                <option value="" style={{ color: "black" }}>
                    {isLoadingPegawai ? "Memuat..." : "-- Pilih Pegawai --"}
                </option>

                {pegawaiList.map((p) => (
                    <option
                    key={p.id_pegawai}
                    value={p.id_pegawai}
                    style={{ color: "black" }}
                    >
                    {p.id_pegawai}
                    </option>
                ))}
                </select>


            {errors.id_pegawai && (
              <p className="text-xs text-red-500 mt-1">
                {errors.id_pegawai}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <FolderKanban className="inline w-4 h-4 mr-1 text-gray-500" />
              Proyek <span className="text-red-500">*</span>
            </label>

          <select
            name="id_proyek"
            value={formData.id_proyek}
            onChange={handleChange}
            disabled={isLoadingProyek}
            className={`w-full px-4 py-2.5 rounded-lg border bg-white focus:ring-2 focus:outline-none ${
                errors.id_proyek
                ? "border-red-500 focus:ring-red-400"
                : "border-gray-300 focus:ring-amber-400"
            }`}
            style={{ color: "black" }}
            >
            <option value="" style={{ color: "black" }}>
                {isLoadingProyek ? "Memuat..." : "-- Pilih Proyek --"}
            </option>

            {proyekList.map((p) => (
                <option
                key={p.id_proyek}
                value={p.id_proyek}
                style={{ color: "black" }}
                >
                {p.nama_proyek}
                </option>
            ))}
            </select>



            {errors.id_proyek && (
              <p className="text-xs text-red-500 mt-1">
                {errors.id_proyek}
              </p>
            )}
          </div>

          {/* JABATAN */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Briefcase className="inline w-4 h-4 mr-1 text-gray-500" />
              Jabatan <span className="text-red-500">*</span>
            </label>

            <input
              type="text"
              name="jabatan"
              value={formData.jabatan}
              onChange={handleChange}
              className={`w-full px-4 py-2.5 rounded-lg border text-gray-800 focus:ring-2 focus:outline-none ${
                errors.jabatan
                  ? "border-red-500 focus:ring-red-400"
                  : "border-gray-300 focus:ring-amber-400"
              }`}
              placeholder="Contoh: Pekerja, Mandor, Supervisor"
            />

            <div className="flex justify-between mt-1">
              <span className="text-xs text-red-500">
                {errors.jabatan}
              </span>
              <span className="text-xs text-gray-400">
                {formData.jabatan.length}/20
              </span>
            </div>

            {/* QUICK SELECT */}
            <div className="flex gap-2 mt-2 ">
              {["pekerja", "mandor", "supervisor"].map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({ ...prev, jabatan: role }))
                  }
                  className="text-xs px-2 py-1 rounded bg-gray-100 text-white hover:bg-amber-100 hover:text-amber-700 transition"
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* BUTTON */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex-1 px-4 py-2.5 border text-white border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 px-4 py-2.5 bg-amber-500 text-white rounded-lg hover:bg-amber-600 disabled:opacity-50"
            >
              {isSubmitting ? "Menyimpan..." : "Tambah Pekerja"}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default TambahPekerjaPage;
