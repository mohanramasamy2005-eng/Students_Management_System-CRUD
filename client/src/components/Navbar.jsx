const StudentIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" />
    <path d="M6.5 11.2v5.1c3.4 2.7 7.6 2.7 11 0v-5.1M21.5 9v6" />
  </svg>
);

const DashboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="3" width="8" height="8" rx="1.5" />
    <rect x="13" y="3" width="8" height="5" rx="1.5" />
    <rect x="13" y="10" width="8" height="11" rx="1.5" />
    <rect x="3" y="13" width="8" height="8" rx="1.5" />
  </svg>
);

const StudentsIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20v-1.5A5.5 5.5 0 0 1 8 13h2a5.5 5.5 0 0 1 5.5 5.5V20M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14a5.5 5.5 0 0 1 3.5 5.1V20" />
  </svg>
);

const BinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
  </svg>
);

const Navbar = ({ onAddStudent, onOpenBin, activeSection, onNavigate }) => (
  <aside className="side-nav">
    <div className="logo">
      <div className="logo-icon">
        <StudentIcon />
      </div>
      <div className="logo-text">Studens Data</div>
    </div>

    <div className="side-nav-label">MENU</div>
    <nav className="side-nav-links" aria-label="Main navigation">
      <button
        className={`side-nav-link ${activeSection === "dashboard" ? "active" : ""}`}
        onClick={() => onNavigate("dashboard")}
      >
        <DashboardIcon />
        Dashboard
      </button>
      <button
        className={`side-nav-link ${activeSection === "students" ? "active" : ""}`}
        onClick={() => onNavigate("students")}
      >
        <StudentsIcon />
        Student Data
      </button>
      <button
        className={`side-nav-link ${activeSection === "recycle" ? "active" : ""}`}
        onClick={onOpenBin}
      >
        <BinIcon />
        Recycle Bin
      </button>
    </nav>

    <button className="btn btn-primary side-nav-add" onClick={onAddStudent}>
      <span aria-hidden="true">+</span>
      Add Student
    </button>
  </aside>
);

export default Navbar;
