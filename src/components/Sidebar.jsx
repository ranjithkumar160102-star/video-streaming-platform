import {
  Home,
  Compass,
  Radio,
  PlaySquare,
  History,
  Heart,
  Settings,
  Menu,
} from "lucide-react";
import { Link } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Compass, label: "Explore", path: "/" },
    { icon: Radio, label: "Live", path: "/" },
    { icon: PlaySquare, label: "Playlists", path: "/playlists" },
    { icon: Heart, label: "Watchlist", path: "/watchlist" },
    { icon: History, label: "History", path: "/history" },
    { icon: Settings, label: "Settings", path: "/" },
  ];

  const subscriptions = [
    "Creator 1",
    "Creator 2",
    "Creator 3",
    "Creator 4",
  ];

  return (
    <div className="hidden md:block w-20 hover:w-64 transition-all duration-300 bg-[#0f172a] border-r border-gray-800 min-h-screen group relative">

      {/* Logo */}
      <div className="flex items-center gap-4 p-5 border-b border-gray-800">
        <Menu className="text-white" size={24} />

        <div className="hidden group-hover:block">
         <h1 className="text-cyan-400 font-bold text-lg">
            StreamVerse
          </h1>
        </div>
      </div>

      {/* Menu */}
      <div className="mt-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link key={index} to={item.path}>
              <div className="flex items-center gap-4 mx-3 my-2 p-3 rounded-xl text-gray-300 hover:bg-cyan-500 hover:text-white cursor-pointer transition">
                <Icon size={22} />

                <span className="hidden group-hover:block font-medium text-sm">
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Subscriptions */}
      <div className="mt-8 px-3 hidden group-hover:block">
        <h3 className="text-gray-400 text-xs uppercase font-semibold mb-3">
          Subscriptions
        </h3>

        {subscriptions.map((channel, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-800 cursor-pointer transition"
          >
            <img
              src={`https://ui-avatars.com/api/?name=${channel}&background=06b6d4&color=fff`}
              alt={channel}
              className="w-8 h-8 rounded-full"
            />

            <span className="text-white text-sm">
              {channel}
            </span>
          </div>
        ))}
      </div>

      {/* Premium */}
      <div className="absolute bottom-5 left-0 w-full px-3">
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-xl text-center hidden group-hover:block">
          <p className="text-white text-sm font-semibold">
            Premium Plan
          </p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;