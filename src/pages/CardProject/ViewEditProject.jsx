import { useEffect, useState } from "react";
import axios from "axios";
import Modal from "../../components/Modal";

const ViewEditProject = ({ isOpen, setIsOpen, id, onSuccess }) => {
  const [proyek, setProyek] = useState({
    nama_proyek: "",
    lokasi_proyek: "",
    deskripsi: "",
    long_proyek: "",
    lat_proyek: "",
  });

 
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    if (!id || !isOpen) return;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await axios.get(
          `http://127.0.0.1:8000/api/proyek/${id}`
        );

        const data = res.data.data[0];

        setProyek({
          nama_proyek: data.nama_proyek || "",
          lokasi_proyek: data.lokasi_proyek || "",
          deskripsi: data.deskripsi || "",
          long_proyek: data.long_proyek || "",
          lat_proyek: data.lat_proyek || "",
        });
      } catch {
        setError("Gagal memuat data proyek");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id, isOpen]);

  const validateForm = () => {
    const errors = {};

    if (!proyek.nama_proyek.trim())
      errors.nama_proyek = "Nama proyek wajib diisi";
    else if (proyek.nama_proyek.length > 50)
      errors.nama_proyek = "Maksimal 50 karakter";

    if (!proyek.lokasi_proyek.trim())
      errors.lokasi_proyek = "Lokasi proyek wajib diisi";
    else if (proyek.lokasi_proyek.length > 255)
      errors.lokasi_proyek = "Maksimal 255 karakter";

    if (proyek.long_proyek && isNaN(proyek.long_proyek))
      errors.long_proyek = "Longitude harus angka";

    if (proyek.lat_proyek && isNaN(proyek.lat_proyek))
      errors.lat_proyek = "Latitude harus angka";

    return errors;
  };

  const handleChange = (field, value) => {
    setProyek({ ...proyek, [field]: value });
    setValidationErrors({ ...validationErrors, [field]: null });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length) {
      setValidationErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await axios.put(
        `http://127.0.0.1:8000/api/proyek/${id}`,
        {
          nama_proyek: proyek.nama_proyek,
          lokasi_proyek: proyek.lokasi_proyek,
          deskripsi: proyek.deskripsi || null,
          log_proyek: parseFloat(proyek.log_proyek) || 0.0,
          lat_proyek: parseFloat(proyek.lat_proyek) || 0.0,
        }
      );

      onSuccess && onSuccess();
      setIsOpen(false);
    } catch (err) {
      if (err.response?.data?.errors) {
        setValidationErrors(err.response.data.errors);
      } else {
        setError("Gagal menyimpan perubahan");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
      <div className="p-6 max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Edit Proyek
        </h1>

        {isLoading && (
          <p className="text-gray-600 text-center">Loading...</p>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {!isLoading && (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* NAMA */}
            <div>
              <label className="block font-semibold text-gray-800 mb-1">
                Nama Proyek <span className="text-red-500">*</span>
              </label>
              <input
                value={proyek.nama_proyek}
                onChange={(e) =>
                  handleChange("nama_proyek", e.target.value)
                }
                className={`w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 ${
                  validationErrors.nama_proyek
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              <div className="flex justify-between text-xs mt-1">
                <span className="text-red-500">
                  {validationErrors.nama_proyek}
                </span>
                <span className="text-gray-500">
                  {proyek.nama_proyek.length}/50
                </span>
              </div>
            </div>

            {/* LOKASI */}
            <div>
              <label className="block font-semibold text-gray-800 mb-1">
                Lokasi Proyek <span className="text-red-500">*</span>
              </label>
              <input
                value={proyek.lokasi_proyek}
                onChange={(e) =>
                  handleChange("lokasi_proyek", e.target.value)
                }
                className={`w-full border rounded-lg px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 ${
                  validationErrors.lokasi_proyek
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
              <span className="text-xs text-red-500">
                {validationErrors.lokasi_proyek}
              </span>
            </div>

            {/* DESKRIPSI */}
            <div>
              <label className="block font-semibold text-gray-800 mb-1">
                Deskripsi
              </label>
              <textarea
                value={proyek.deskripsi}
                onChange={(e) =>
                  handleChange("deskripsi", e.target.value)
                }
                rows={3}
                style={{
                        overflowY: "scroll",
                        scrollbarWidth: "none",     
                        msOverflowStyle: "none"     
                    }}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:ring-2 focus:ring-blue-500 "
              />
            </div>

 
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="font-semibold text-gray-800 mb-1 block">
                  Longitude
                </label>
                <input
                  type="number"
                  value={proyek.long_proyek}
                  onChange={(e) =>
                    handleChange("long_proyek", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800"
                />
                <span className="text-xs text-red-500">
                  {validationErrors.long_proyek}
                </span>
              </div>

              <div>
                <label className="font-semibold text-gray-800 mb-1 block">
                  Latitude
                </label>
                <input
                  type="number"
                  value={proyek.lat_proyek}
                  onChange={(e) =>
                    handleChange("lat_proyek", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800"
                />
                <span className="text-xs text-red-500">
                  {validationErrors.lat_proyek}
                </span>
              </div>
            </div>

        
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex-1 bg-gray-200  py-2 rounded-lg text-white hover:bg-gray-300"
              >
                Batal
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
};

export default ViewEditProject;
