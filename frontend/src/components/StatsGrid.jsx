
import {
  Users,
  Stethoscope,
  CalendarCheck,
  BedDouble,
} from "lucide-react";

import StatCard from "./StatCard";

const statistics = [
  {
    title: "Total Patients",
    value: "1,250",
    icon: Users,
    color: "#2878C8",
    description: "Registered patients",
  },
  {
    title: "Total Doctors",
    value: "48",
    icon: Stethoscope,
    color: "#198754",
    description: "Active doctors",
  },
  {
    title: "Today's Appointments",
    value: "32",
    icon: CalendarCheck,
    color: "#D58A16",
    description: "Scheduled appointments",
  },
  {
    title: "Occupied IPD Beds",
    value: "65",
    icon: BedDouble,
    color: "#8055B8",
    description: "Currently occupied",
  },
];

function StatsGrid() {
  return (
    <div className="stats-grid">
      {statistics.map((item) => (
        <StatCard
          key={item.title}
          {...item}
        />
      ))}
    </div>
  );
}

export default StatsGrid;
