import React, { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL;
const API_URL = `${API_BASE}/master/summary`;
export default function MasterSummary() {
  const [summary, setSummary] = useState(null);
  const [filters, setFilters] = useState({
    university: "",
    session: "",
    center_code: "",
  });
  const [search, setSearch] = useState("");
  const [page, setPage] = useState({
    university: 1,
    center: 1,
    session: 1,
  });

  const rowsPerPage = 100;

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      if (!data.success) throw new Error("Failed to fetch summary");
      setSummary(data.summary);
    } catch (err) {
      console.error("Error loading summary:", err);
    }
  };

  const resetFilters = () => {
    setFilters({ university: "", session: "", center_code: "" });
    setSearch("");
    setPage({ university: 1, center: 1, session: 1 });
  };

  const filteredData = (data, key) => {
    if (!data) return [];
    const s = search.toLowerCase();

    if (key === "center") {
      return data.filter(
        (row) =>
          (!filters.university || row.university === filters.university) &&
          (!filters.session || row.session === filters.session) &&
          (!filters.center_code || row.center_code === filters.center_code) &&
          Object.values(row).some((v) => String(v).toLowerCase().includes(s))
      );
    }
    return data.filter((row) =>
      Object.values(row).some((v) => String(v).toLowerCase().includes(s))
    );
  };

  const changePage = (key, delta, totalPages) => {
    setPage((p) => ({
      ...p,
      [key]: Math.min(Math.max(p[key] + delta, 1), totalPages),
    }));
  };

  const updateCards = (universityWise) => {
    if (!universityWise) return { totalStudents: 0, totalCompany: 0, totalUniversity: 0, totalDifference: 0 };

    const totalStudents = universityWise.reduce((s, u) => s + Number(u.total_students || 0), 0);
    const totalCompany = universityWise.reduce((s, u) => s + Number(u.company_sharing || 0), 0);
    const totalUniversity = universityWise.reduce((s, u) => s + Number(u.university_sharing || 0), 0);
    const totalDifference = totalCompany - totalUniversity;

    return { totalStudents, totalCompany, totalUniversity, totalDifference };
  };

  const renderTable = (data, headers, key) => {
    if (!data.length) return <p>No records found</p>;

    const start = (page[key] - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    const paginatedData = data.slice(start, end);
    const totalPages = Math.ceil(data.length / rowsPerPage);

    let totalStudents = 0,
      totalPayments = 0,
      totalAmount = 0,
      totalCompany = 0,
      totalUniversity = 0,
      totalDiff = 0;

    return (
      <>
        <div className="table-controls mb-2 d-flex justify-content-between">
          <span className="text-muted">
            Showing {start + 1}-{Math.min(end, data.length)} of {data.length}
          </span>
        </div>

        <table className="table table-bordered table-striped table-hover">
          <thead className="table-success">
            <tr>
              {headers.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((r, i) => {
              const diff =
                (Number(r.company_sharing) || 0) -
                (Number(r.university_sharing) || 0);
              totalStudents += Number(r.total_students || 0);
              totalPayments += Number(r.total_payments || 0);
              totalAmount += Number(r.total_amount || 0);
              totalCompany += Number(r.company_sharing || 0);
              totalUniversity += Number(r.university_sharing || 0);
              totalDiff += diff;
              return (
                <tr key={i}>
                  {Object.values(r).map((v, j) => (
                    <td key={j}>{v ?? ""}</td>
                  ))}
                  <td>₹{diff.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
          <tfoot className="fw-bold table-light">
            <tr>
              <td colSpan={headers.length - 6} className="text-end">
                Total:
              </td>
              <td>{totalStudents}</td>
              <td>{totalPayments}</td>
              <td>₹{totalAmount.toLocaleString()}</td>
              <td>₹{totalCompany.toLocaleString()}</td>
              <td>₹{totalUniversity.toLocaleString()}</td>
              <td>₹{totalDiff.toLocaleString()}</td>
            </tr>
          </tfoot>
        </table>

        <div className="d-flex justify-content-between align-items-center mt-2">
          <button
            className="btn btn-sm btn-outline-secondary"
            disabled={page[key] === 1}
            onClick={() => changePage(key, -1, totalPages)}
          >
            ⬅ Prev
          </button>
          <span>
            Page {page[key]} of {totalPages}
          </span>
          <button
            className="btn btn-sm btn-outline-secondary"
            disabled={page[key] === totalPages}
            onClick={() => changePage(key, 1, totalPages)}
          >
            Next ➡
          </button>
        </div>
      </>
    );
  };

  if (!summary) return <div className="text-center mt-5">Loading...</div>;

  const filteredUniversity = filteredData(summary.universityWise, "university");
  const filteredCenter = filteredData(summary.centerWise, "center");
  const filteredSession = filteredData(summary.sessionWise, "session");

  const cardData = updateCards(filteredUniversity);
  const allUniversities = [...new Set(summary.centerWise.map((u) => u.university))];
  const allCenters = [...new Set(summary.centerWise.map((u) => u.center_code))];
  const allSessions = [...new Set(summary.centerWise.map((u) => u.session))];

  return (
    <div className="container mt-4">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3 fixed-top">
        <a className="navbar-brand text-white fw-bold" href="/">
          🎓 University Panel
        </a>
        <div className="ms-auto">
          <a href="/master" className="btn btn-success btn-sm me-2">
            Master
          </a>
          <a href="/students" className="btn btn-outline-light btn-sm me-2">
            Students
          </a>
          <a href="/payments" className="btn btn-warning btn-sm">
            Payments
          </a>
        </div>
      </nav>

      <div className="mt-5 pt-4">
        <h3 className="text-success mb-3">📊 Master Summary Dashboard</h3>

        {/* ✅ Summary Cards */}
        <div className="row g-3 mb-4">
          <SummaryCard title="Total Students" value={cardData.totalStudents} color="primary" />
          <SummaryCard title="Company Sharing" value={`₹${cardData.totalCompany.toLocaleString()}`} color="warning" />
          <SummaryCard title="University Sharing" value={`₹${cardData.totalUniversity.toLocaleString()}`} color="success" />
          <SummaryCard title="Total Difference" value={`₹${cardData.totalDifference.toLocaleString()}`} color="info" />
        </div>

      

        {/* ✅ Tables */}
        <h5 className="text-success">🏫 University-wise Summary</h5>
        <div className="table-responsive mb-4">
          {renderTable(filteredUniversity, [
            "University",
            "Total Students",
            "Total Payments",
            "Total Amount",
            "Company Sharing",
            "University Sharing",
            "Difference",
          ], "university")}
        </div>
  {/* ✅ Filters */}
        <div className="filters bg-light p-3 rounded shadow-sm mb-4">
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <select
              className="form-select w-auto"
              value={filters.university}
              onChange={(e) => setFilters({ ...filters, university: e.target.value })}
            >
              <option value="">All Universities</option>
              {allUniversities.map((u) => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>

            <select
              className="form-select w-auto"
              value={filters.session}
              onChange={(e) => setFilters({ ...filters, session: e.target.value })}
            >
              <option value="">All Sessions</option>
              {allSessions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <select
              className="form-select w-auto"
              value={filters.center_code}
              onChange={(e) => setFilters({ ...filters, center_code: e.target.value })}
            >
              <option value="">All Centers</option>
              {allCenters.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <input
              className="form-control w-auto"
              placeholder="🔍 Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="btn btn-danger btn-sm" onClick={resetFilters}>
              Reset
            </button>
          </div>
        </div>
        <h5 className="text-success">🏢 Center (IGC)-wise Summary</h5>
        <div className="table-responsive mb-4">
          {renderTable(filteredCenter, [
            "University",
            "Session",
            "Center Code",
            "Total Students",
            "Total Payments",
            "Total Amount",
            "Company Sharing",
            "University Sharing",
            "Difference",
          ], "center")}
        </div>

        <h5 className="text-success">📅 Session-wise Summary</h5>
        <div className="table-responsive mb-4">
          {renderTable(filteredSession, [
            "Session",
            "Total Students",
            "Total Payments",
            "Total Amount",
            "Company Sharing",
            "University Sharing",
            "Difference",
          ], "session")}
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, color }) {
  return (
    <div className="col-md-3">
      <div className="card card-summary p-3" style={{ borderLeft: "5px solid #198754" }}>
        <h6>{title}</h6>
        <h3 className={`fw-bold text-${color}`}>{value}</h3>
      </div>
    </div>
  );
}
