import PasswordInput from '../../components/PasswordInput'

function AdminStudentsTab({
  searchTerm,
  setSearchTerm,
  formOpen,
  setFormOpen,
  resetStudentForm,
  handleSaveStudent,
  editingStudentId,
  setEditingStudentId,
  stuName,
  setStuName,
  stuCourse,
  setStuCourse,
  selectableCourseNames,
  stuPhone,
  setStuPhone,
  stuBatch,
  setStuBatch,
  stuEmail,
  setStuEmail,
  stuPass,
  setStuPass,
  filteredStudents,
  onToggleStudentStatus,
  onDeleteStudent,
}) {
  return (
    <div className="dash-fullpage-section">
      <div className="dash-section-toolbar">
        <input
          type="search"
          className="crud-search-input"
          placeholder="Search ID, name, course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          type="button"
          className="btn-add-plus"
          onClick={() => {
            if (formOpen) resetStudentForm()
            else setFormOpen(true)
          }}
        >
          <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
          <span>{formOpen ? 'Back to Students' : 'Add Student'}</span>
        </button>
      </div>

      {formOpen ? (
        <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveStudent}>
          <div className="crud-form-head">
            <h3>{editingStudentId ? 'Edit Student' : 'Create Student ID'}</h3>
            <button type="button" className="crud-cancel-link" onClick={resetStudentForm}>
              Cancel
            </button>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Student Name</span>
              <input type="text" required value={stuName} onChange={(e) => setStuName(e.target.value)} />
            </label>
            <label>
              <span>Course</span>
              <select value={stuCourse} onChange={(e) => setStuCourse(e.target.value)}>
                {selectableCourseNames.map((title) => (
                  <option key={title} value={title}>{title}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Phone</span>
              <input type="tel" value={stuPhone} onChange={(e) => setStuPhone(e.target.value)} />
            </label>
            <label>
              <span>Batch</span>
              <input type="text" value={stuBatch} onChange={(e) => setStuBatch(e.target.value)} />
            </label>
          </div>
          <div className="crud-form-row-2">
            <label>
              <span>Email (for Welcome Mail)</span>
              <input type="email" value={stuEmail} onChange={(e) => setStuEmail(e.target.value)} />
            </label>
            <label>
              <span>{editingStudentId ? 'Reset Password (optional)' : 'Student Password (min 6 chars)'}</span>
              <PasswordInput
                required={!editingStudentId}
                minLength={6}
                placeholder={editingStudentId ? 'Leave blank to keep current' : 'Enter student password'}
                value={stuPass}
                onChange={(e) => setStuPass(e.target.value)}
              />
            </label>
          </div>
          <button type="submit" className="btn-primary-blue">
            {editingStudentId ? 'Save Student Changes' : 'Generate Student ID'}
          </button>
        </form>
      ) : (
        <div className="portal-list-panel">
          {filteredStudents.length === 0 ? (
            <p className="portal-empty">No students registered yet. Click &quot;+ Add Student&quot; to create an ID.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-data-table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Name</th>
                    <th>Course</th>
                    <th>Batch</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((s) => (
                    <tr key={s.id}>
                      <td><strong>{s.studentId}</strong></td>
                      <td>{s.name}</td>
                      <td>{s.course}</td>
                      <td>{s.batch}</td>
                      <td>{s.email || '—'}</td>
                      <td>{s.phone || '—'}</td>
                      <td>
                        <span className={`status-chip ${s.isActive ? 'is-active' : 'is-inactive'}`}>
                          {s.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions-row">
                          <button
                            type="button"
                            className="btn-action-edit"
                            onClick={() => {
                              setEditingStudentId(s.id)
                              setStuName(s.name)
                              setStuCourse(s.course)
                              setStuPhone(s.phone || '')
                              setStuEmail(s.email || '')
                              setStuBatch(s.batch || 'Regular')
                              setStuPass('')
                              setFormOpen(true)
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn-action-view"
                            onClick={() => onToggleStudentStatus(s)}
                          >
                            {s.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            type="button"
                            className="btn-action-delete"
                            onClick={() => onDeleteStudent(s)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default AdminStudentsTab
