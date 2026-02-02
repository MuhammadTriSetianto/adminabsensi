    import { useEffect, useState } from "react";
    import Modal from "../../components/Modal";
    import axios from "axios";

    const ViewDelete = ({ isOpen, setIsOpen, id }) => {
    const [proyek, setProyek] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const getData = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`http://127.0.0.1:8000/api/proyek/${id}`);
            const data = response.data.data[0];
            setProyek(data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
        };

        if (isOpen && id) {
        getData();
        }
    }, [id, isOpen]);

    const deleteData = async () => {
        try {
        setDeleting(true);
        await axios.delete(`http://127.0.0.1:8000/api/proyek/delete_proyek/${id}`);
        // Berhasil dihapus
        setIsOpen(false);
        // Anda bisa menambahkan callback atau refresh data di sini
        } catch (err) {
        console.log(err);
        } finally {
        setDeleting(false);
        }
    };

    return (
    <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
    <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-auto"
    >
        {/* Header dengan ikon warning */}
        <div className="bg-gradient-to-br from-red-500 to-red-600 px-6 py-6 flex items-center gap-4 rounded-t-2xl">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
            <svg
            className="w-7 h-7 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
            </svg>
        </div>
        <h2 className="text-xl font-bold text-white">
            Apakah Anda yakin ingin menghapus data proyek ini?
        </h2>
        </div>

        {/* Body */}
        <div className="px-6 py-6 max-h-[80vh] overflow-y-auto"
        style={{
                overflowY: "scroll",
                scrollbarWidth: "none",     
                msOverflowStyle: "none"     
            }}>
        {loading ? (
            <div className="flex flex-col items-center justify-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500 mb-4"></div>
            <p className="text-gray-500">Memuat data...</p>
            </div>
        ) : (
            <>
            {proyek && (
                <div className="bg-gray-50 rounded-xl p-5 mb-6 border border-gray-200">
                <div className="space-y-3">
                    {Object.entries(proyek).map(([key, value]) => (
                    <div key={key} className="flex items-center gap-3">
                        <span className="text-xs font-semibold text-gray-500 uppercase whitespace-nowrap min-w-[150px]">
                        {key.replace(/_/g, " ")}:
                        </span>
                        <span className="text-sm text-gray-800 font-medium flex-1">
                        {value || "-"}
                        </span>
                    </div>
                    ))}
                </div>
                </div>
            )}

            <div className="bg-red-50 border-l-4 border-red-500 p-4">
                <div className="flex items-start">
                <svg
                    className="w-5 h-5 text-red-500 mt-0.5 mr-3 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                >
                    <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                    />
                </svg>
                <p className="text-sm text-red-700">
                    <span className="font-semibold">Perhatian!</span> Tindakan ini tidak dapat
                    dibatalkan. Data yang dihapus akan hilang secara permanen.
                </p>
                </div>
            </div>
            </>
        )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex gap-3 rounded-b-2xl">
        <button
            onClick={() => setIsOpen(false)}
            disabled={deleting}
            className="flex-1 px-6 py-3 text-white bg-white border-2 border-gray-300 font-semibold rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
        >
            Tidak, Batalkan
        </button>
        <button
            onClick={deleteData}
            disabled={loading || deleting}
            className="flex-1 px-6 py-3  from-red-500 to-red-600 text-white font-semibold rounded-xl hover:from-red-600 hover:to-red-700 transition-all duration-200 transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-2"
        >
            {deleting ? (
            <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Menghapus...</span>
            </>
            ) : (
            <>
                <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
                </svg>
                <span>Ya, Hapus</span>
            </>
            )}
        </button>
        </div>
    </div>
    </Modal>

    );
    };

    export default ViewDelete;