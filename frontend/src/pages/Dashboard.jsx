

import MainLayout from "../layouts/MainLayout";
import StatsGrid from "../components/StatsGrid";
import RecentPatients from "../components/RecentPatients";
import UpcomingAppointments from "../components/UpcomingAppointments";

function Dashboard() {
  return (
    <MainLayout>
      <div className="dashboard-header">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome to MedVice Hospital Management System.</p>
        </div>
      </div>

      {/* Dashboard Statistics */}
      <StatsGrid />

      {/* Recent Patients */}
      <RecentPatients />

      {/* Upcoming Appointments */}
      <UpcomingAppointments />
    </MainLayout>
  );
}

export default Dashboard;
