import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/applications";
const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

async function request(url, method = "GET", body) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export default function App() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    request(API)
      .then(setApplications)
      .catch((err) => setError(err.message));
  }, []);

  async function save(url, method, body) {
    try {
      setError("");
      await request(url, method, body);
      setApplications(await request(API));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (await save(API, "POST", { company, role })) {
      setCompany("");
      setRole("");
    }
  }

  const filteredApplications = applications.filter(
    (item) => statusFilter === "All" || item.status === statusFilter
  );

  return (
    <main>
      <h1>Internship Tracker</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Company" value={company} required
          onChange={(e) => setCompany(e.target.value)} />
        <input placeholder="Role" value={role} required
          onChange={(e) => setRole(e.target.value)} />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option key="All">All</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}
      {filteredApplications.length === 0 && (
        applications.length > 0 && statusFilter !== "All"
          ? <p>No applications with this status.</p>
          : <p>No applications yet.</p>
      )}

      <ul>
        {filteredApplications.map((item) => (
          <li key={item._id}>
            <span><b>{item.company}</b>, {item.role}</span>
            <select value={item.status}
              onChange={(e) => save(`${API}/${item._id}`, "PUT", { status: e.target.value })}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <button onClick={() => save(`${API}/${item._id}`, "DELETE")}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}