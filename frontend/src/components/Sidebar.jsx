
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  CalendarDays,
  Building2,
  BedDouble,
  CreditCard,
  Settings,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Patients", icon: Users },
  { name: "Doctors", icon: Stethoscope },
  { name: "Appointments", icon: CalendarDays },
  { name: "Departments", icon: Building2 },
  { name: "IPD Management", icon: BedDouble },
  { name: "Billing", icon: CreditCard },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Stethoscope size={28} />
        <span>MedVice HMS</span>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              href="#"
              key={item.name}
              className={`sidebar-link ${index === 0 ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <a href="#" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </a>

        <a href="#" className="sidebar-link">
          <LogOut size={19} />
          <span>Logout</span>
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
