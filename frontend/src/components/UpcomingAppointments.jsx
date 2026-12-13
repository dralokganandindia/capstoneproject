
import { CalendarDays } from "lucide-react";

const appointments = [
  {
    id: 1,
    patient: "Arun Kumar",
    doctor: "Dr. Rahul Menon",
    department: "Cardiology",
    date: "13 Dec 2026",
    time: "09:30 AM",
    status: "Confirmed",
  },
  {
    id: 2,
    patient: "Meera Nair",
    doctor: "Dr. Anjali",
    department: "Ophthalmology",
    date: "13 Dec 2026",
    time: "10:30 AM",
    status: "Pending",
  },
  {
    id: 3,
    patient: "Rahul Das",
    doctor: "Dr. Vivek",
    department: "Orthopedics",
    date: "13 Dec 2026",
    time: "11:30 AM",
    status: "Confirmed",
  },
];

function UpcomingAppointments() {
  return (
    <div className="upcoming-appointments">
      <div className="section-heading">
        <h4>
          <CalendarDays size={21} />
          Upcoming Appointments
        </h4>
        <p>Scheduled patient appointments</p>
      </div>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((item) => (
              <tr key={item.id}>
                <td>{item.patient}</td>
                <td>{item.doctor}</td>
                <td>{item.department}</td>
                <td>{item.date}</td>
                <td>{item.time}</td>
                <td>
                  <span
                    className={`appointment-status ${
                      item.status.toLowerCase()
                    }`}
                  >
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UpcomingAppointments;
