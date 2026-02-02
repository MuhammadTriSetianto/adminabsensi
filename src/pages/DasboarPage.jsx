import React, { use, useState } from 'react';
import { Building2, HardHat, CheckCircle, Clock, MapPin, Eye, Edit, Trash2, Plus, FileText, Bell, Search, LogOut, ChevronDown } from 'lucide-react';
import axios from 'axios';
import { useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import ContentCard from '../components/ContentCard';
import * as XLSX from "xlsx";
import { useNavigate } from "react-router-dom";
import TambahProyekPage from '../pages/AddServices/TambahPekerjaPage';
import TambahPekerjaPage from '../pages/AddServices/TambahProyekPage';
// Main Dashboard Component
const DashboardPage = () => {
  
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [open, setOpen] = useState(false);
  const [addProyek, setAddProyek] = useState(false);
  const [addPekerja, setAddPekerja] = useState(false);
  const [loading, setLoading] = useState(false);
   const navigate = useNavigate();
  useEffect(() => {
    const fetchProjects = async () => {
      var getDateMooth = new Date().getMonth() + 1;
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/proyek');
        const data = response.data.data; 
        const projeckThisMooth = data.filter((proyek)=>{
          return new Date(proyek.created_at).getMonth() + 1 == getDateMooth
        })
        setProjects(data);
      }
      catch (error) {
        console.log(error);
      }
    }
  

    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/users');
        const data = response.data.data; 
        const filterPerkerja = data.filter((pekerja)=>{
             return pekerja.id_role == 3
          });
        setUsers(filterPerkerja);
      }
      catch (error) {
        alert(error);
      }
    }
  
    fetchUsers();
    fetchProjects();
  }, []);
  //batas use effect
  
    const handlePindahPage = () => {
        navigate("/laporan");
      };

    const cetakLaporanBulanIni = async () => {
    setLoading(true);
    try {
    
      const response = await axios.get("http://127.0.0.1:8000/api/absen/laporan");

      const data = response.data.data; 
      
      if (!Array.isArray(data) || data.length === 0) {
        alert("Data laporan kosong!");
        return;
      }

      // Generate Excel
      const ws = XLSX.utils.json_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Laporan Kehadiran");

      // File name: Laporan_Kehadiran_08-01-2026.xlsx
      const tanggalSekarang = new Date().toLocaleDateString().replace(/\//g, "-");
      XLSX.writeFile(wb, `Laporan_Kehadiran_${tanggalSekarang}.xlsx`);
    } catch (error) {
      console.error("Gagal cetak laporan:", error);
      alert("Gagal mengambil data laporan!");
    } finally {
      setLoading(false);
      setOpen(false); // Tutup dropdown jika ada
    }
  };

  const renderPage = () => {
    switch(activeMenu) {
      case 'dashboard':
        return <DashboardPage />;
      case 'users':
        return <UsersPage />;
      case 'documents':
        return <UsersPage />;
      case 'notifications':
        return <NotificationsPage />;
      default:
        return <DashboardPage />;
    }
  };

  const cards = [
    { icon: Building2, title: 'Total Proyek',  number: `${projects.length} Proyek`,  color: 'blue' },
    { icon: HardHat, title: 'Pekerja Aktif',  number: `${users.length} Pekerja`, color: 'green' },
    
  ];
  return (
    <div className="w-full bg-gray-50">
      {/* Top Navigation */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="flex items-center justify-between p-4 max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center shadow-lg">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col sticky top-0">
              <h2 className="text-xl font-bold text-gray-800">BuildPro Dashboard</h2>
              <p className="text-sm text-gray-500">Sistem Manajemen Proyek Pembangunan</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
           
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="w-full max-w-7xl  mx-auto p-4">
        <PageHeader 
          title="Dashboard Overview" 
          subtitle="Selamat datang! Berikut ringkasan proyek pembangunan hari ini."
        />
        
       

        <div className="mb-6 relative flex flex-wrap gap-3">
          <button onClick={() => setAddProyek(!addProyek)} className="relative flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg">
            <Plus className="w-5 h-5" />
            <span className="font-medium">Tambah Proyek</span>
          </button>
           {addProyek && (
              <TambahProyekPage isOpen={addProyek} setIsOpen={setAddProyek}  />
            )}
          <button  onClick={() => setAddPekerja(!addPekerja)}  className=" relative flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors shadow-lg">
            <Plus className="w-5 h-5" />
            <span className="font-medium">Tambah Pekerja</span>
          </button>
            {addPekerja && (
              <TambahPekerjaPage isOpen={addPekerja} setIsOpen={setAddPekerja}  />
            )}
          <button onClick={() => handlePindahPage() } className=" relative flex items-center  space-x-2 px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors shadow-lg">
            <FileText className="w-5 h-5" />
            <span className="font-medium">Cetak Laporan</span>
            </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {cards .map((card, index) => (
            <ContentCard key={index} {...card} />
          ))}
        </div>

        {/* Active Projects Section */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center">
              <Building2 className="w-6 h-6 mr-2 text-blue-600" />
              Proyek Baru Bulan ini
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {projects.map((project) => (
              <ProjectCard key={project.id_proyek} project={project} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;