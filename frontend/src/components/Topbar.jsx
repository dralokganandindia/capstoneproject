
import { Search, Bell, UserCircle } from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">
      <div>
        <h5>Hospital Administration</h5>
        <p>Manage your hospital efficiently</p>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search..." />
        </div>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <UserCircle size={32} color="#2878C8" />
      </div>
    </header>
  );
}

export default Topbar;
