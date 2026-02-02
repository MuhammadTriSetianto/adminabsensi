import React from "react";
import { MapPin, Map, Eye , Edit, Trash2} from "lucide-react";
import ViewDetail from "../pages/CardProject/ViewDetailProject.jsx";
import ModelEdit from "../pages/CardProject/ViewEditProject.jsx";
import ModelHapus from "../pages/CardProject/ViewDeleteProject.jsx";

const ProjectCard = ({ project }) => {

const [isOpenDetail, setIsOpenDetail] = React.useState(false);
const [isOpenEdit, setIsOpenEdit] = React.useState(false);
const [isOpenHapus, setIsOpenHapus] = React.useState(false);

  return (
    <div className="p-5 border-2 border-gray-100 rounded-xl hover:border-blue-300 hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-gray-800 mb-2 text-lg">{project.nama_proyek}</h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{project.deskripsi}</p>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span className="flex items-start">
              <Map className="w-10 h-10 mr-1 text-orange-500" />
              {project.lokasi_proyek}
            </span>
            <span className="flex items-center ">
              <MapPin className="w-4 h-4 mr-1 text-orange-500" />
              longitude:{project.long_proyek}, 
              <MapPin className="w-4 h-4 mr-1 text-orange-500" />
              latitude:{project.lat_proyek}
            </span>
          </div>
        </div>
        
      </div>
      <div className="flex space-x-2 pt-3 border-t border-gray-100">
        <button onClick={() => setIsOpenDetail(!isOpenDetail)} className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
          <Eye className="w-4 h-4" />
          <span>Detail</span>
        </button>
          {isOpenDetail && (
            <ViewDetail isOpen={isOpenDetail} setIsOpen={setIsOpenDetail} id={project.id_proyek} />
          )}
        <button onClick={() => setIsOpenEdit(!isOpenEdit)} className="flex-1 flex items-center justify-center space-x-1 px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium">
          <Edit className="w-4 h-4" />
          <span>Edit</span>
        </button>
          {
            isOpenEdit && (
              <ModelEdit isOpen={isOpenEdit} setIsOpen={setIsOpenEdit} id={project.id_proyek} />
            )
          }
        <button onClick={()=> setIsOpenHapus(!isOpenHapus)} className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
          <Trash2 className="w-4 h-4" />
        </button>
        {isOpenHapus&&
        <ModelHapus isOpen={isOpenHapus} setIsOpen={setIsOpenHapus} id={project.id_proyek} />
        }
      </div>
    </div>
  );
};
export default ProjectCard;