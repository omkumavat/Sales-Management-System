import { useState } from "react";
import {
  LayoutDashboard,
  Link as LinkIcon,
  Package,
  Settings,
  FileText,
  ChevronDown,
  CircleDot,
} from "lucide-react";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [expandedMenus, setExpandedMenus] = useState({});

  const toggleSubmenu = (menu) => {
    setExpandedMenus((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const menuItems = [
    { id: "dashboard", name: "Dashboard", icon: <LayoutDashboard size={18} />, hasSubmenu: false },
    { id: "nexus", name: "Nexus", icon: <LinkIcon size={18} />, hasSubmenu: false },
    {
      id: "pre-order",
      name: "Pre-order",
      icon: <Package size={18} />,
      hasSubmenu: true,
      submenu: [
        { id: "active", name: "Active" },
        { id: "booked", name: "Booked" },
        { id: "closed", name: "Closed" },
      ],
    },
    { id: "services", name: "Services", icon: <Settings size={18} />, hasSubmenu: false },
    {
      id: "invoices",
      name: "Invoices",
      icon: <FileText size={18} />,
      hasSubmenu: true,
      submenu: [
        { id: "proforma", name: "Proforma Invoices" },
        { id: "final", name: "Final Invoices" },
      ],
    },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center font-bold text-lg">
              V
            </div>
            <div>
              <h2 className="font-semibold text-sm">Vault</h2>
              <p className="text-xs text-gray-400">Aniweg Yadav</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-gray-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          {menuItems.map((item) => (
            <div key={item.id}>
              <button
                onClick={() => {
                  setActiveMenu(item.id);
                  if (item.hasSubmenu) toggleSubmenu(item.id);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-colors ${
                  activeMenu === item.id
                    ? "bg-gray-800 text-white border-r-4 border-blue-500"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span>{item.icon}</span>
                  <span>{item.name}</span>
                </div>

                {item.hasSubmenu && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${
                      expandedMenus[item.id] ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>

              {item.hasSubmenu && expandedMenus[item.id] && (
                <div className="bg-gray-950">
                  {item.submenu.map((subItem) => (
                    <button
                      key={subItem.id}
                      onClick={() => setActiveMenu(subItem.id)}
                      className={`w-full flex items-center px-12 py-2 text-sm transition-colors ${
                        activeMenu === subItem.id
                          ? "bg-gray-800 text-white"
                          : "text-gray-400 hover:bg-gray-800 hover:text-white"
                      }`}
                    >
                      <CircleDot size={12} className="mr-2" />
                      {subItem.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
