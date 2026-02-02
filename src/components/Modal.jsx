import { X } from "lucide-react";

const Modal = ({ isOpen, setIsOpen, children }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed h-auto w-auto inset-0 bg-transparent bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="bg-white h-auto w-auto rounded-2xl shadow-2xl max-w-md p-8 relative animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tombol Close */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute -top-1 -right-1  text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>

        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
