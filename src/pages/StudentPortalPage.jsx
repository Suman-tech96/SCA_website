import { useEffect, useState } from 'react'
import logoImg from '../assets/Logo.png'
import PasswordInput from '../components/PasswordInput'
import { useRouter } from '../routerContext'
import { api } from '../services/api'

const STUDENT_TOKEN_KEY = 'sca_student_token'

function StudentSidebarIcon({ id }) {
  switch (id) {
    case 'overview':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      )
    case 'materials':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
      )
    case 'certificates':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      )
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
        </svg>
      )
  }
}

function StudentPortalPage({ onAuthChange }) {
  const { navigate } = useRouter()
  const [token, setToken] = useState(() => localStorage.getItem(STUDENT_TOKEN_KEY) || '')
  const [student, setStudent] = useState(null)
  const [materials, setMaterials] = useState([])
  const [videos, setVideos] = useState([])
  const [certificates, setCertificates] = useState([])
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (onAuthChange) onAuthChange(Boolean(student))
    return () => {
      if (onAuthChange) onAuthChange(false)
    }
  }, [student, onAuthChange])

  useEffect(() => {
    if (!token) return
    let active = true

    async function loadPortal() {
      try {
        const { user } = await api.getStudentMe(token)
        if (!active) return
        setStudent(user)
      } catch (err) {
        if (!active) return
        if (err?.status === 401 || err?.status === 403) {
          localStorage.removeItem(STUDENT_TOKEN_KEY)
          setToken('')
          setStudent(null)
        }
        return
      }

      const [matRes, vidRes, certRes] = await Promise.allSettled([
        api.listMaterials(token),
        api.listVideos('?section=Academy'),
        api.listCertificates(token),
      ])

      if (!active) return
      if (matRes.status === 'fulfilled') setMaterials(matRes.value.materials || [])
      if (vidRes.status === 'fulfilled') setVideos(vidRes.value.videos || [])
      if (certRes.status === 'fulfilled') setCertificates(certRes.value.certificates || [])
    }

    loadPortal()
    return () => {
      active = false
    }
  }, [token])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.studentLogin(identifier, password)
      localStorage.setItem(STUDENT_TOKEN_KEY, res.token)
      setToken(res.token)
      setStudent(res.user)
      setPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    const currentToken = token
    localStorage.removeItem(STUDENT_TOKEN_KEY)
    setToken('')
    setStudent(null)
    setMaterials([])
    setVideos([])
    setCertificates([])
    setActiveTab('overview')
    setSidebarOpen(false)
    setError('')
    if (currentToken) {
      api.studentLogout(currentToken).catch(() => {})
    }
  }

  if (!student) {
    return (
      <section className="login-screen-section">
        <div className="container">
          <div className="login-panel-card">
            <div className="login-panel-brand">
              <img src={logoImg} alt="Sabira Computer Academy & Studio" className="login-panel-logo" />
              <div>
                <span className="login-panel-kicker">Sabira Computer Academy &amp; Studio</span>
                <h1>Student Login</h1>
              </div>
            </div>
            <p className="login-panel-sub">
              Enter the Student ID and password issued by the academy.
            </p>

            {error && <div className="portal-alert-error">{error}</div>}

            <form className="enquiry-form" onSubmit={handleLogin}>
              <label>
                <span>Student ID or Email</span>
                <input
                  type="text"
                  required
                  placeholder="e.g. SCA-2026-0001"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />
              </label>

              <label>
                <span>Password</span>
                <PasswordInput
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>

              <button type="submit" className="btn-primary-blue login-submit-btn" disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>
        </div>
      </section>
    )
  }

  const myCourseMaterials = materials.filter((m) => m.course === student.course)
  const myCourseVideos = videos.filter(
    (v) => !v.course || v.course.toLowerCase() === student.course.toLowerCase()
  )

  const navItems = [
    { id: 'overview', label: 'Dashboard', count: null },
    { id: 'materials', label: 'Study Materials', count: myCourseMaterials.length },
    { id: 'videos', label: 'Lecture Videos', count: myCourseVideos.length },
    { id: 'certificates', label: 'Certificates', count: certificates.length },
  ]

  const currentNav = navItems.find((item) => item.id === activeTab) || navItems[0]

  const selectTab = (id) => {
    setActiveTab(id)
    setSidebarOpen(false)
  }

  return (
    <div className="dash-shell">
      <aside className={`dash-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="dash-sidebar-header">
          <img src={logoImg} alt="Sabira Logo" className="dash-sidebar-logo" />
          <div>
            <strong>SABIRA</strong>
            <span>Student Portal</span>
          </div>
          <button
            type="button"
            className="dash-sidebar-close"
            aria-label="Close sidebar"
            onClick={() => setSidebarOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="dash-sidebar-nav" aria-label="Student dashboard navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`dash-nav-btn ${activeTab === item.id ? 'is-active' : ''}`}
              onClick={() => selectTab(item.id)}
            >
              <span className="dash-nav-label">
                <StudentSidebarIcon id={item.id} />
                <span>{item.label}</span>
              </span>
              {item.count !== null && <span className="dash-nav-count">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="dash-sidebar-footer">
          <div className="dash-user-mini">
            <strong>{student.name}</strong>
            <span>{student.studentId} · {student.course}</span>
          </div>
          <div className="dash-sidebar-actions">
            <button
              type="button"
              className="dash-side-btn-ghost"
              onClick={() => navigate('/')}
            >
              View Website
            </button>
            <button
              type="button"
              className="dash-side-btn-danger"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="dash-main">
        <div className="dash-topbar">
          <div className="dash-topbar-left">
            <button
              type="button"
              className="dash-mobile-toggle"
              aria-label="Open menu"
              onClick={() => setSidebarOpen(true)}
            >
              ☰
            </button>
            <div>
              <h1>{currentNav.label}</h1>
              <p>
                {student.studentId} · {student.course} ({student.batch})
              </p>
            </div>
          </div>

          <div className="dash-topbar-right">
            <span className="dash-status-pill is-ok">Active Student</span>
          </div>
        </div>

        <div className="dash-content">
          {activeTab === 'overview' && (
            <div className="dash-overview">
              <div className="dash-kpi-grid">
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('materials')}>
                  <span className="dash-kpi-label">My Course PDFs</span>
                  <strong className="dash-kpi-value text-blue">{myCourseMaterials.length}</strong>
                  <span className="dash-kpi-sub">Open study materials →</span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('videos')}>
                  <span className="dash-kpi-label">Lecture Videos</span>
                  <strong className="dash-kpi-value text-purple">{myCourseVideos.length}</strong>
                  <span className="dash-kpi-sub">Watch recorded lessons →</span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('certificates')}>
                  <span className="dash-kpi-label">My Certificates</span>
                  <strong className="dash-kpi-value text-orange">{certificates.length}</strong>
                  <span className="dash-kpi-sub">View &amp; download →</span>
                </button>
                <div className="dash-kpi-card">
                  <span className="dash-kpi-label">Enrolled Course</span>
                  <strong className="dash-kpi-value text-emerald" style={{ fontSize: '20px' }}>
                    {student.course}
                  </strong>
                  <span className="dash-kpi-sub">Batch: {student.batch}</span>
                </div>
              </div>

              <div className="dash-panel">
                <h3>Student Profile</h3>
                <ul className="dash-info-list">
                  <li>
                    <span>Student ID:</span>
                    <strong>{student.studentId}</strong>
                  </li>
                  <li>
                    <span>Full Name:</span>
                    <strong>{student.name}</strong>
                  </li>
                  <li>
                    <span>Course:</span>
                    <strong>{student.course}</strong>
                  </li>
                  <li>
                    <span>Batch:</span>
                    <strong>{student.batch}</strong>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="portal-block" style={{ marginTop: 0 }}>
              <div className="section-header-row">
                <div>
                  <h3>Study Materials — {student.course}</h3>
                  <p className="section-subheading">
                    Notes, lab guides, and assignments for your enrolled course.
                  </p>
                </div>
              </div>

              {myCourseMaterials.length === 0 ? (
                <p className="portal-empty">No study materials uploaded yet for {student.course}.</p>
              ) : (
                <div className="portal-cards-grid">
                  {myCourseMaterials.map((item) => (
                    <article key={item.id} className="portal-item-card">
                      <span className="corner-badge">{item.category}</span>
                      <h4>{item.title}</h4>
                      <p className="course-meta">{item.course}</p>
                      {item.description && <p className="portal-desc">{item.description}</p>}
                      <a
                        href={item.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-blue portal-btn-sm"
                      >
                        Open / Download PDF
                      </a>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="portal-block" style={{ marginTop: 0 }}>
              <h3>Academy Lecture Videos</h3>
              {myCourseVideos.length === 0 ? (
                <p className="portal-empty">No academy lecture videos uploaded yet for your course.</p>
              ) : (
                <div className="portal-cards-grid">
                  {myCourseVideos.map((vid) => (
                    <article key={vid.id} className="portal-item-card">
                      <span className="modal-badge modal-badge-purple">{vid.category}</span>
                      <h4>{vid.title}</h4>
                      {vid.course && <p className="course-meta">{vid.course}</p>}
                      {vid.youtubeId ? (
                        <div className="youtube-embed-wrap" style={{ marginBottom: 0 }}>
                          <iframe
                            title={vid.title}
                            src={`https://www.youtube.com/embed/${vid.youtubeId}`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <video
                          controls
                          poster={vid.thumbnailUrl || undefined}
                          className="portal-video-player"
                          src={vid.videoUrl}
                        />
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="portal-block" style={{ marginTop: 0 }}>
              <div className="section-header-row">
                <div>
                  <h3>My Certificates</h3>
                  <p className="section-subheading">
                    Official certificates issued for {student.studentId}.
                  </p>
                </div>
              </div>

              {certificates.length === 0 ? (
                <p className="portal-empty">No certificates have been issued to your ID yet.</p>
              ) : (
                <div className="portal-cards-grid">
                  {certificates.map((cert) => (
                    <article key={cert.id} className="portal-item-card">
                      <span className="modal-badge">{cert.certificateNo}</span>
                      <h4>{cert.course}</h4>
                      <p className="course-meta">
                        Student: {cert.studentName} ({cert.studentId})
                      </p>
                      <p className="course-meta">
                        Grade: <strong>{cert.grade}</strong> · Issued: {cert.issueDate}
                      </p>
                      {cert.remarks && <p className="portal-desc">{cert.remarks}</p>}
                      <a
                        href={cert.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary-blue portal-btn-sm"
                      >
                        Download Certificate
                      </a>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentPortalPage
