import { useEffect, useState } from "react";
import axios from "axios";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

const UserProfile = ({ isOpen }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  /* ===== FETCH PROFILE ===== */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://127.0.0.1:8000/api/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
              Accept: "application/json",
            },
          }
        );

        if (res.data.success) {
          setUser({
            name: res.data.data.name,
            email: res.data.data.email,
            avatar:
              res.data.data.image ??
              `https://ui-avatars.com/api/?name=${res.data.data.name}`,
          });
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchProfile();
  }, []);

  /* ===== LOGOUT ===== */
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://127.0.0.1:8000/api/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      // HAPUS TOKEN & REDIRECT
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  if (!user) return null;

  return (
    <div className="p-3 border-t border-slate-700/50">
      <div
        className={`flex items-center justify-between p-2.5 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 ${
          !isOpen && "justify-center"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-9 h-9 rounded-full ring-2 ring-emerald-500"
          />

          {isOpen && (
            <div>
              <p className="text-sm font-semibold text-white">
                {user.name}
              </p>
              <p className="text-xs text-emerald-400">
                {user.email}
              </p>
            </div>
          )}
        </div>

        {isOpen && (
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg hover:bg-red-500/20 text-red-400"
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default UserProfile;
