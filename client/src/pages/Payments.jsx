import React, { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const API_URL = `${API_BASE}/payments`;
const MASTER_URL = `${API_BASE}/master`;
export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  const [session, setSession] = useState("");
  const [university, setUniversity] = useState("");

  const [sessions, setSessions] = useState([]);
  const [universities, setUniversities] = useState([]);

  const [filters, setFilters] = useState({
    session: "",
    university: "",
    mode: "",
    search: "",
  });

  // Load master data (sessions & universities)
  useEffect(() => {
    loadMaster();
    fetchPayments();
  }, []);

  async function loadMaster() {
    try {
      const res = await fetch(MASTER_URL);
      const data = await res.json();
      if (data.success) {
        setSessions(data.sessions || []);
        setUniversities(data.universities || []);
      }
    } catch (err) {
      console.error("Error loading master:", err);
    }
  }

  // Fetch all payments
  async function fetchPayments() {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (data.success) {
        setPayments(data.payments);
        setFiltered(data.payments);
      }
    } catch (err) {
      console.error("Error fetching payments:", err);
    }
    setLoading(false);
  }

  // Upload Excel File
  async function handleUpload(e) {
    e.preventDefault();
    if (!file || !session || !university) {
      alert("Please select session, university, and choose a file!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("session", session);
    formData.append("university", university);

    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      alert(data.message);
      if (data.success) fetchPayments();
    } catch (err) {
      console.error("Upload error:", err);
    } finally {
      setLoading(false);
      setFile(null);
    }
  }

  // Apply filters
  useEffect(() => {
    let f = [...payments];

 if (filters.session)
  f = f.filter(
    (p) => p.session?.trim().toLowerCase() === filters.session.toLowerCase()
  );

if (filters.university)
  f = f.filter(
    (p) =>
      p.university?.trim().toLowerCase() === filters.university.toLowerCase()
  );

    if (filters.mode)
      f = f.filter(
        (p) =>
          p.payment_mode &&
          p.payment_mode.toLowerCase() === filters.mode.toLowerCase()
      );

    if (filters.search)
      f = f.filter(
        (p) =>
          p.center_code?.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.ref_id?.toLowerCase().includes(filters.search.toLowerCase())
      );

    setFiltered(f);
  }, [filters, payments]);

  const totalPaid = filtered.reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return (
    <div className="container mt-4">
      <h3 className="text-warning mb-3">💰 Payments Summary</h3>

      {/* ---------- Upload Section ---------- */}
      <form
        onSubmit={handleUpload}
        className="border p-3 rounded bg-light mb-4 shadow-sm"
      >
        <div className="row align-items-center g-3">
          <div className="col-md-3">
            <label className="form-label">Session</label>
            <select
              className="form-select"
              value={session}
              onChange={(e) => setSession(e.target.value)}
            >
              <option value="">Select Session</option>
                     <option value="">Select Session</option>
                <option value="JAN 2022">JAN 2022</option>
                <option value="JULY 2022">JULY 2022</option>
                <option value="JAN 2023">JAN 2023</option>
                <option value="JULY 2023">JULY 2023</option>
                <option value="JAN 2024">JAN 2024</option>
                <option value="JULY 2024">JULY 2024</option>
                <option value="JAN 2025">JAN 2025</option>
                <option value="JULY 2025">JULY 2025</option>
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label">University</label>
            <select
              className="form-select"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
            >
              <option value="">Select University</option>
              <option value="">Select University</option>
                <option value="SGVU">SGVU</option>
                <option value="VGU">VGU</option>
                <option value="JECRC">JECRC</option>
                <option value="JNU">JNU</option>
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label">Upload Excel</label>
            <input
              type="file"
              accept=".xlsx, .xls"
              className="form-control"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </div>
          <div className="col-md-3 d-flex align-items-end">
            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={loading}
            >
              {loading ? "Uploading..." : "Upload Payments"}
            </button>
          </div>
        </div>
      </form>

      {/* ---------- Filters ---------- */}
      <div className="filters mb-3 d-flex flex-wrap gap-2 align-items-center">
        <select
          className="form-select w-auto"
          value={filters.session}
          onChange={(e) => setFilters({ ...filters, session: e.target.value })}
        >
          <option value="">All Sessions</option>
          {sessions.map((s) => (
            <option key={s.id || s.session} value={s.session}>
              {s.session}
            </option>
          ))}
        </select>

        <select
          className="form-select w-auto"
          value={filters.university}
          onChange={(e) =>
            setFilters({ ...filters, university: e.target.value })
          }
        >
          <option value="">All Universities</option>
          {universities.map((u) => (
            <option key={u.id || u.university} value={u.university}>
              {u.university}
            </option>
          ))}
        </select>

        <select
          className="form-select w-auto"
          value={filters.mode}
          onChange={(e) => setFilters({ ...filters, mode: e.target.value })}
        >
          <option value="">All Modes</option>
          <option value="Cash">Cash</option>
          <option value="Online">Online</option>
          <option value="Cheque">Cheque</option>
        </select>

        <input
          type="text"
          className="form-control w-auto"
          placeholder="Search Center Code / Ref ID"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <h6 className="ms-auto text-success mb-0">
          Total Received: ₹{totalPaid.toLocaleString()}
        </h6>
      </div>

      {/* ---------- Table ---------- */}
      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p className="text-muted">No payments found.</p>
      ) : (
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>University</th>
              <th>Center Code</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Ref ID</th>
              <th>Session</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id}>
                <td>{i + 1}</td>
                <td>{p.university}</td>
                <td>{p.center_code}</td>
                <td>₹{Number(p.amount).toLocaleString()}</td>
                <td>{p.payment_mode}</td>
                <td>{p.ref_id}</td>
                <td>{p.session}</td>
                <td>
                  {p.transaction_date
                    ? new Date(p.transaction_date).toLocaleDateString()
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
