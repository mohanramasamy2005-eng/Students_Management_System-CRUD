import { useState } from "react";
import useStudents from "../hooks/useStudents";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import StudentTable from "../components/StudentTable";
import StudentModal from "../components/StudentModal";
import ConfirmDialog from "../components/ConfirmDialog";
import Toast from "../components/Toast";
import RecycleBinModal from "../components/RecycleBinModal";
import { getApiErrorMessage, logApiError } from "../services/studentApi";

const icons = {
  total: {
    color: "#28734e",
    path: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  depts: {
    color: "#3475bd",
    path: (
      <>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9,22 9,12 15,12 15,22" />
      </>
    ),
  },
  cgpa: {
    color: "#a36a12",
    path: (
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    ),
  },
};

const Dashboard = () => {
  const {
    students,
    loading,
    error,
    search,
    setSearch,
    department,
    setDepartment,
    sort,
    setSort,
    addStudent,
    editStudent,
    removeStudent,
    deletedStudents,
    fetchDeletedStudents,
    restoreDeletedStudent,
  } = useStudents();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [binOpen, setBinOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [navCollapsed, setNavCollapsed] = useState(
    () => window.matchMedia("(max-width: 640px)").matches,
  );

  const showToast = (message, type = "success", options = {}) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type, ...options }]);
    if (options.duration !== 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, options.duration || 3500);
    }
    return id;
  };

  const openAddModal = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditing(student);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
  };

  const navigateTo = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    if (window.matchMedia("(max-width: 640px)").matches) {
      setNavCollapsed(true);
    }
  };

  const handleSubmit = async (payload) => {
    try {
      if (editing) {
        await editStudent(editing._id, payload);
        showToast("Student updated successfully", "success");
      } else {
        await addStudent(payload);
        showToast("Student added successfully", "success");
      }
      closeModal();
    } catch (err) {
      logApiError("save student", err);
      const message = getApiErrorMessage(err);
      showToast(message, "error");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const deleted = deleteTarget;
      await removeStudent(deleted._id);
      setDeleteTarget(null);
      let undoToastId;
      undoToastId = showToast("Student moved to Recycle Bin", "success", {
        duration: 0,
        actionLabel: "Undo",
        onAction: async () => {
          try {
            await restoreDeletedStudent(deleted._id);
            setToasts((prev) =>
              prev.filter((toast) => toast.id !== undoToastId),
            );
            showToast("Student restored successfully", "success");
          } catch (err) {
            logApiError("restore student", err);
            showToast(getApiErrorMessage(err), "error");
          }
        },
      });
    } catch (err) {
      logApiError("delete student", err);
      const message = getApiErrorMessage(err);
      showToast(message, "error");
      setDeleteTarget(null);
    }
  };

  const openRecycleBin = async () => {
    setActiveSection("recycle");
    if (window.matchMedia("(max-width: 640px)").matches) {
      setNavCollapsed(true);
    }
    try {
      await fetchDeletedStudents();
      setBinOpen(true);
    } catch (err) {
      logApiError("load deleted students", err);
      showToast(getApiErrorMessage(err), "error");
    }
  };

  const handleRestore = async (student) => {
    try {
      await restoreDeletedStudent(student._id);
      showToast("Student restored successfully", "success");
    } catch (err) {
      logApiError("restore student", err);
      showToast(getApiErrorMessage(err), "error");
    }
  };

  // Compute statistics
  const totalStudents = students.length;
  const totalDepts = new Set(students.map((s) => s.department)).size;
  const avgCgpa =
    students.length > 0
      ? students.reduce((acc, s) => acc + (Number(s.cgpa) || 0), 0) /
        students.length
      : 0;

  return (
    <>
      <Navbar
        onAddStudent={openAddModal}
        onOpenBin={openRecycleBin}
        activeSection={activeSection}
        onNavigate={navigateTo}
        collapsed={navCollapsed}
        onToggle={() => setNavCollapsed((collapsed) => !collapsed)}
      />

      <main className={`main-content ${navCollapsed ? "nav-collapsed" : ""}`}>
        <div className="container">
        <div className="stats-row" id="dashboard">
          <StatsCard
            label="Total Students"
            value={loading ? "—" : totalStudents}
            icon={icons.total}
            color="green"
          />
          <StatsCard
            label="Departments"
            value={loading ? "—" : totalDepts}
            icon={icons.depts}
            color="blue"
          />
          <StatsCard
            label="Avg CGPA"
            value={loading ? "—" : avgCgpa > 0 ? avgCgpa.toFixed(2) : "—"}
            icon={icons.cgpa}
            color="yellow"
          />
        </div>

        {error && <div className="error-banner">{error}</div>}

        <section id="students" className="students-section">
        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar
            department={department}
            onDepartmentChange={setDepartment}
            sort={sort}
            onSortChange={setSort}
          />
        </div>

        <StudentTable
          students={students}
          loading={loading}
          onEdit={openEditModal}
          onDelete={setDeleteTarget}
        />
        </section>
      </div>
      </main>

      <StudentModal
        open={modalOpen}
        editing={editing}
        students={students}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        student={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
      />

      <RecycleBinModal
        open={binOpen}
        students={deletedStudents}
        onClose={() => setBinOpen(false)}
        onRestore={handleRestore}
      />

      <div className="toast-container">
        {toasts.map((t) => (
          <Toast
            key={t.id}
            message={t.message}
            type={t.type}
            actionLabel={t.actionLabel}
            onAction={t.onAction}
            onDismiss={
              t.actionLabel
                ? () =>
                    setToasts((prev) =>
                      prev.filter((toast) => toast.id !== t.id),
                    )
                : null
            }
          />
        ))}
      </div>
    </>
  );
};

export default Dashboard;
