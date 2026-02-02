import { useEffect, useState } from 'react';
import { 
  MapPin, FileText, Map, Calendar, Users, Briefcase, MapPinned, User, Clock, ExternalLink
} from 'lucide-react';
import Modal from '../../components/Modal';
import axios from 'axios';

const ViewDetail = ({ isOpen, setIsOpen, id }) => {
    const [proyek, setProyek] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isOpen && id) {
            getProyek();
        }
    }, [id, isOpen]);

    const getProyek = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/proyek/${id}`);
            const data = response.data.data[0];
            console.log(data);
            setProyek(data);

        } catch (err) {
            console.error(err);
            setError('Gagal memuat detail proyek');
        } finally {
            setIsLoading(false);
        }
    };

    const openMaps = () => {
        if (proyek?.lat_proyek && proyek?.log_proyek) {
            window.open(`https://www.google.com/maps?q=${proyek.lat_proyek},${proyek.log_proyek}`, '_blank');
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'
        });
    };

    return (
        <Modal isOpen={isOpen} setIsOpen={setIsOpen}>
            <div className="space-y-6 w-full max-w-lg">
                {isLoading && (
                    <div className="flex flex-col items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
                        <p className="mt-4 text-gray-500">Memuat data...</p>
                    </div>
                )}

                {error && !isLoading && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                        <p className="text-red-600">{error}</p>
                        <button onClick={getProyek} className="mt-3 text-sm text-red-700 hover:text-red-800 underline">
                            Coba lagi
                        </button>
                    </div>
                )}

                {proyek && !isLoading && (
                    <div className="space-y-4">
                        {/* Header */}
                        <div className="border-b border-gray-200 pb-4">
                            <h2 className="text-2xl font-bold text-gray-800">{proyek.nama_proyek || 'Detail Proyek'}</h2>
                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <Calendar className="w-4 h-4" /> Dibuat: {formatDate(proyek.created_at)}
                            </div>
                        </div>

                        {/* Lokasi */}
                        <div className="bg-gray-50 rounded-lg p-4 flex items-start gap-3">
                            <div className="bg-amber-100 rounded-full p-2 mt-1">
                                <MapPin className="w-5 h-5 text-amber-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 mb-1">Lokasi Proyek</h3>
                                <p className="text-gray-600 text-sm">{proyek.lokasi_proyek || '-'}</p>
                                {proyek.lat_proyek && proyek.log_proyek && (
                                    <button
                                        onClick={openMaps}
                                        className="mt-2 flex items-center gap-1 text-green-700 hover:text-green-800 text-sm font-medium"
                                    >
                                        <MapPinned className="w-4 h-4" /> Lihat di Google Maps <ExternalLink className="w-3 h-3" />
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Deskripsi */}
                        {proyek.deskripsi && (
                            <div className="bg-blue-50 rounded-lg p-4 flex items-start gap-3">
                                <div className="bg-blue-100 rounded-full p-2 mt-1">
                                    <FileText className="w-5 h-5 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-1">Deskripsi</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{proyek.deskripsi}</p>
                                </div>
                            </div>
                        )}

                        {/* Footer */}
                        <div className="flex gap-3 pt-4 border-t border-gray-200">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="flex-1 px-4 py-2.5 border text-white border-gray-300  rounded-lg hover:bg-gray-50 transition-colors font-medium"
                            >
                                Tutup
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default ViewDetail;
