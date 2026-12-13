const RecycleBinModal = ({ open, students = [], onClose, onRestore }) => {
  if (!open) return null;

  return (
    <div className="overlay active" onClick={onClose}>
      <div className="modal recycle-modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-title">
          <span>Recycle Bin</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        {students.length === 0 ? (
          <p className="empty-bin">No deleted students.</p>
        ) : (
          <div className="bin-list">
            {students.map((student) => (
              <div className="bin-row" key={student._id}>
                <div>
                  <strong>{student.name}</strong>
                  <div className="bin-meta">
                    {student.roll_no} · {student.gender || "Male"} · Deleted{" "}
                    {student.deleted_at
                      ? new Date(student.deleted_at).toLocaleString()
                      : ""}
                  </div>
                </div>
                <button className="btn btn-primary btn-sm" onClick={() => onRestore(student)}>
                  Restore
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecycleBinModal;
