import { useEffect, useState } from "react";
import { supabase } from "./supabase";

type PatientStatus =
  | "Referred"
  | "Triaged"
  | "Assessed"
  | "In Treatment"
  | "Discharged";

type Patient = {
  id: number;
  name: string;
  status: PatientStatus;
};

const statuses: PatientStatus[] = [
  "Referred",
  "Triaged",
  "Assessed",
  "In Treatment",
  "Discharged",
];

function App() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .order("id");

    if (error) {
      console.error("Error loading patients:", error);
      setMessage(`Load error: ${error.message}`);
    } else {
      setPatients(data as Patient[]);
    }

    setLoading(false);
  };

  const handleStatusChange = async (id: number, newStatus: PatientStatus) => {
    setMessage("");

    const { error } = await supabase
      .from("patients")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      console.error("Error updating status:", error);
      setMessage(`Update error: ${error.message}`);
      return;
    }

    setPatients((currentPatients) =>
      currentPatients.map((patient) =>
        patient.id === id ? { ...patient, status: newStatus } : patient
      )
    );

    setMessage("Status updated successfully.");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Patient Status Tracker</h1>

      {message && <p>{message}</p>}

      {loading ? (
        <p>Loading patients...</p>
      ) : (
        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
            maxWidth: "700px",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th style={cellStyle}>ID</th>
              <th style={cellStyle}>Name</th>
              <th style={cellStyle}>Status</th>
              <th style={cellStyle}>Update</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td style={cellStyle}>{patient.id}</td>
                <td style={cellStyle}>{patient.name}</td>
                <td style={cellStyle}>{patient.status}</td>
                <td style={cellStyle}>
                  <select
                    value={patient.status}
                    onChange={(e) =>
                      handleStatusChange(
                        patient.id,
                        e.target.value as PatientStatus
                      )
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const cellStyle: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "10px",
  textAlign: "left",
};

export default App;