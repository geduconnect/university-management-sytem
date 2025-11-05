import React, { useEffect, useState } from "react";

export default function Students() {
const API_BASE = import.meta.env.VITE_API_BASE_URL;
const API_STUDENTS = `${API_BASE}/students`;
const API_MASTER = `${API_BASE}/master`;

  const [allStudents, setAllStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage] = useState(100);
  const [masterData, setMasterData] = useState({ universities: [], sessions: [] });
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadUniversity, setUploadUniversity] = useState("");
  const [uploadSession, setUploadSession] = useState("");

  const [filters, setFilters] = useState({
    search: "",
    university: "",
    session: "",
    center_code: "",
    semester: "",
    course: "",
    sid: "",
  });

  // ✅ Load master data (universities + sessions)
  const loadMaster = async () => {
    try {
      const res = await fetch(API_MASTER);
      const data = await res.json();
      if (data.success) setMasterData(data);
    } catch (err) {
      console.error("Error loading master:", err);
    }
  };

  // ✅ Fetch students
  const fetchStudents = async () => {
    try {
      const res = await fetch(API_STUDENTS);
      const data = await res.json();
      if (data.success) {
        setAllStudents(data.data);
        setFilteredStudents(data.data);
      }
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  // ✅ Handle Excel Upload
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) return alert("Please select a file");
    if (!uploadUniversity || !uploadSession)
      return alert("Please select university and session");

    const formData = new FormData();
    formData.append("file", uploadFile);
    formData.append("university", uploadUniversity);
    formData.append("session", uploadSession);

    try {
      const res = await fetch(`${API_STUDENTS}/upload`, {
        method: "POST",
        body: formData,
      });
      const result = await res.json();
      alert(result.message);
      fetchStudents();
    } catch (err) {
      alert("Upload failed");
      console.error(err);
    }
  };

  // ✅ Handle Reset
  const handleReset = async () => {
    if (!window.confirm("Are you sure you want to delete all records?")) return;
    await fetch(`${API_STUDENTS}/reset`, { method: "DELETE" });
    fetchStudents();
  };

  // ✅ Filter Logic
  const applyFilters = () => {
    const search = filters.search.toLowerCase();
    let result = allStudents.filter((s) => {
      return (
        (!filters.university || s.university === filters.university) &&
        (!filters.session || s.session === filters.session) &&
        (!filters.center_code || s.center_code === filters.center_code) &&
        (!filters.semester || s.semester === filters.semester) &&
        (!filters.course || s.course === filters.course) &&
        (!filters.sid || s.sid === filters.sid) &&
        Object.values(s).some((v) => v && v.toString().toLowerCase().includes(search))
      );
    });
    setFilteredStudents(result);
    setCurrentPage(1);
  };

  // ✅ Unique filter options
  const uniqueValues = (key) =>
    [...new Set(allStudents.map((d) => d[key]).filter(Boolean))].sort();

  useEffect(() => {
    loadMaster();
    fetchStudents();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, allStudents]);

  // ✅ Pagination
  const start = (currentPage - 1) * rowsPerPage;
  const pageData = filteredStudents.slice(start, start + rowsPerPage);
  const totalPages = Math.ceil(filteredStudents.length / rowsPerPage);

  return (
    <div className="container mt-5 pt-4">
      {/* ✅ Navbar */}
      
      <h3 className="text-success mb-3 mt-5">🎓 Student Data Management</h3>

      {/* ✅ Upload Form */}
      <div className="card p-3 mb-3 shadow-sm">
        <form onSubmit={handleUpload}>
          <div className="row g-2 align-items-center">
            <div className="col-md-3">
              <label className="form-label">University</label>
              <select
                className="form-select"
                required
                value={uploadUniversity}
                onChange={(e) => setUploadUniversity(e.target.value)}
              >
                <option value="">Select University</option>
                <option value="SGVU">SGVU</option>
                <option value="VGU">VGU</option>
                <option value="JECRC">JECRC</option>

                <option value="JNU">JNU</option>
              </select>
            </div>

            <div className="col-md-3">
              <label className="form-label">Session</label>
              <select
                className="form-select"
                required
                value={uploadSession}
                onChange={(e) => setUploadSession(e.target.value)}
              >
                <option value="">-- Select Session --</option>
                <option value="JAN 2022">JAN 2022</option>
                <option value="JULY 2022">JULY 2022</option>
                <option value="JAN 2023">JAN 2023</option>
                <option value="JULY 2023">JULY 2023</option>
                <option value="JAN 2043">JAN 2024</option>
                <option value="JULY 2024">JULY 2024</option>
                <option value="JAN 2025">JAN 2025</option>
                <option value="JULY 2025">JULY 2025</option>
                <option value="JAN 2026">JAN 2026</option>
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Upload Excel/CSV</label>
              <div className="input-group">
                <input
                  type="file"
                  className="form-control"
                  accept=".xlsx,.xls,.csv"
                  onChange={(e) => setUploadFile(e.target.files[0])}
                  required
                />
                <button type="submit" className="btn btn-primary">
                  Upload
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* ✅ Filters */}
      <div className="filters d-flex flex-wrap gap-2 align-items-center mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search..."
          style={{ width: "200px" }}
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        {[
          { key: "university", label: "University" },
          { key: "session", label: "Session" },
          { key: "center_code", label: "Center Code" },
          { key: "semester", label: "Semester" },
          { key: "course", label: "Course" },
          { key: "sid", label: "SID/Enroll No" },
        ].map(({ key, label }) => (
          <select
            key={key}
            className="form-select"
            style={{ width: "150px" }}
            value={filters[key]}
            onChange={(e) => setFilters({ ...filters, [key]: e.target.value })}
          >
            <option value="">{label}</option>
            {uniqueValues(key).map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        ))}

        <button className="btn btn-danger" onClick={handleReset}>
          Reset Students
        </button>
      </div>

      {/* ✅ Table */}
      <div className="table-responsive">
        {pageData.length ? (
          <table className="table table-bordered table-striped">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Session</th>
                <th>University</th>
                <th>Center Code</th>
                <th>SID</th>
                <th>Student Name</th>
                <th>Course</th>
                <th>Semester</th>
                <th>Company Sharing</th>
                <th>University Sharing</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((r, i) => (
                <tr key={r.id || i}>
                  <td>{start + i + 1}</td>
                  <td>{r.session}</td>
                  <td>{r.university}</td>
                  <td>{r.center_code}</td>
                  <td>{r.sid}</td>
                  <td>{r.student_name}</td>
                  <td>{r.course}</td>
                  <td>{r.semester}</td>
                  <td>{r.company_sharing}</td>
                  <td>{r.university_sharing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-muted">No records found.</p>
        )}
      </div>

      {/* ✅ Pagination */}
      <div className="d-flex justify-content-end my-3">
        <ul className="pagination">
          <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            >
              Prev
            </button>
          </li>
          {[...Array(totalPages)].map((_, i) => (
            <li
              key={i}
              className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            </li>
          ))}
          <li
            className={`page-item ${currentPage === totalPages ? "disabled" : ""
              }`}
          >
            <button
              className="page-link"
              onClick={() =>
                setCurrentPage((p) => Math.min(totalPages, p + 1))
              }
            >
              Next
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}
