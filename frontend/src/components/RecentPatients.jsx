
const patients = [
  {
    id: "P001",
    name: "Arun Kumar",
    age: 35,
    gender: "Male",
    department: "Cardiology",
    status: "Completed",
  },
  {
    id: "P002",
    name: "Meera Nair",
    age: 28,
    gender: "Female",
    department: "Ophthalmology",
    status: "Pending",
  },
  {
    id: "P003",
    name: "Rahul Das",
    age: 45,
    gender: "Male",
    department: "Orthopedics",
    status: "Completed",
  },
  {
    id: "P004",
    name: "Anjali Menon",
    age: 32,
    gender: "Female",
    department: "Dermatology",
    status: "Pending",
  },
];

function RecentPatients() {
  return (
    <div className="recent-patients">
      <h4>Recent Patients</h4>
      <p>Recently registered patients</p>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Department</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name}</td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>{patient.department}</td>
                <td>
                  <span
                    className={`status-badge ${
                      patient.status === "Completed"
                        ? "completed"
                        : "pending"
                    }`}
                  >
                    {patient.status}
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

export default RecentPatients;
