import { useEffect, useState } from 'react'
import logoImg from '../assets/Logo.png'
import PasswordInput from '../components/PasswordInput'
import PieChartCard from '../components/PieChartCard'
import { COURSE_CATEGORIES, COURSES } from '../data/siteData'
import { useRouter } from '../routerContext'
import { api } from '../services/api'

const ADMIN_TOKEN_KEY = 'sca_admin_token'

function SidebarIcon({ id }) {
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
    case 'courses':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      )
    case 'materials':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      )
    case 'students':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      )
    case 'gallery':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      )
    case 'videos':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="23 7 16 12 23 17 23 7" />
          <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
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
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      )
  }
}

function AdminDashboardPage({ onAuthChange }) {
  const { navigate } = useRouter()
  const [token, setToken] = useState(() => localStorage.getItem(ADMIN_TOKEN_KEY) || '')
  const [admin, setAdmin] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)

  // Login form
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [statusMsg, setStatusMsg] = useState('')
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  // Data lists
  const [courses, setCourses] = useState([])
  const [students, setStudents] = useState([])
  const [materials, setMaterials] = useState([])
  const [videos, setVideos] = useState([])
  const [videoListTab, setVideoListTab] = useState('youtube')
  const [galleryPhotos, setGalleryPhotos] = useState([])
  const [certificates, setCertificates] = useState([])
  const [dashboardData, setDashboardData] = useState(null)
  const [breakdownChart, setBreakdownChart] = useState('studentsByCourse')

  // Course CRUD form
  const [editingCourseId, setEditingCourseId] = useState(null)
  const [crsTitle, setCrsTitle] = useState('')
  const [crsCategory, setCrsCategory] = useState('Office & Basics')
  const [crsDuration, setCrsDuration] = useState('3 months')
  const [crsLevel, setCrsLevel] = useState('Beginner')
  const [crsMode, setCrsMode] = useState('Classroom / Online')
  const [crsPrice, setCrsPrice] = useState('₹4,500')
  const [crsDesc, setCrsDesc] = useState('')
  const [crsHighlights, setCrsHighlights] = useState('')
  const [crsFeatured, setCrsFeatured] = useState(true)
  const [crsImage, setCrsImage] = useState(null)

  // Student CRUD form
  const [editingStudentId, setEditingStudentId] = useState(null)
  const [stuName, setStuName] = useState('')
  const [stuCourse, setStuCourse] = useState(COURSES[0].title)
  const [stuPhone, setStuPhone] = useState('')
  const [stuEmail, setStuEmail] = useState('')
  const [stuBatch, setStuBatch] = useState('Morning 9 AM')
  const [stuPass, setStuPass] = useState('')

  // Material CRUD form
  const [editingMaterialId, setEditingMaterialId] = useState(null)
  const [matTitle, setMatTitle] = useState('')
  const [matCourseId, setMatCourseId] = useState('')
  const [matCourseFallback, setMatCourseFallback] = useState(COURSES[0].title)
  const [matCategory, setMatCategory] = useState('Notes')
  const [matDesc, setMatDesc] = useState('')
  const [matFile, setMatFile] = useState(null)

  // Video CRUD form
  const [editingVideoId, setEditingVideoId] = useState(null)
  const [vidSourceType, setVidSourceType] = useState('youtube')
  const [vidTitle, setVidTitle] = useState('')
  const [vidSection, setVidSection] = useState('Studio')
  const [vidCategory, setVidCategory] = useState('YouTube Channel')
  const [vidCourse, setVidCourse] = useState('')
  const [vidYoutubeUrl, setVidYoutubeUrl] = useState('')
  const [vidFile, setVidFile] = useState(null)
  const [vidThumbFile, setVidThumbFile] = useState(null)
  const [videoUploading, setVideoUploading] = useState(false)

  // Gallery CRUD form
  const [editingGalleryId, setEditingGalleryId] = useState(null)
  const [galTitle, setGalTitle] = useState('')
  const [galCategory, setGalCategory] = useState('Computer Lab')
  const [galCaption, setGalCaption] = useState('')
  const [galFile, setGalFile] = useState(null)

  // Certificate CRUD form
  const [editingCertId, setEditingCertId] = useState(null)
  const [certNo, setCertNo] = useState('')
  const [certStudentId, setCertStudentId] = useState('')
  const [certStudentName, setCertStudentName] = useState('')
  const [certCourse, setCertCourse] = useState(COURSES[0].title)
  const [certGrade, setCertGrade] = useState('A+')
  const [certIssueDate, setCertIssueDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [certRemarks, setCertRemarks] = useState('')
  const [certFile, setCertFile] = useState(null)

  // Replace credentials form
  const [currPass, setCurrPass] = useState('')
  const [newName, setNewName] = useState('')
  const [newEmail, setNewEmail] = useState('')
  const [newPass, setNewPass] = useState('')
  const [healthInfo, setHealthInfo] = useState(null)

  useEffect(() => {
    if (onAuthChange) onAuthChange(Boolean(admin))
    return () => {
      if (onAuthChange) onAuthChange(false)
    }
  }, [admin, onAuthChange])

  useEffect(() => {
    if (!token) return
    let active = true

    async function fetchAdminData() {
      try {
        const meRes = await api.getAdminMe(token)
        if (!active) return
        setAdmin(meRes.user)
      } catch (err) {
        if (!active) return
        if (err?.status === 401 || err?.status === 403) {
          localStorage.removeItem(ADMIN_TOKEN_KEY)
          setToken('')
          setAdmin(null)
        }
        return
      }

      const [dashRes, crsRes, stuRes, matRes, vidRes, galRes, certRes, hlthRes] =
        await Promise.allSettled([
          api.getAdminDashboard(token),
          api.listCourses(),
          api.listStudents(token),
          api.listMaterials(token),
          api.listVideos(),
          api.listGallery(),
          api.listCertificates(token),
          api.getHealth(),
        ])

      if (!active) return

      if (dashRes.status === 'fulfilled') setDashboardData(dashRes.value)
      if (hlthRes.status === 'fulfilled') setHealthInfo(hlthRes.value)

      if (crsRes.status === 'fulfilled') {
        const loadedCourses = crsRes.value.courses || []
        setCourses(loadedCourses)
        if (loadedCourses.length > 0) {
          setMatCourseId(loadedCourses[0].id)
          setStuCourse(loadedCourses[0].title)
          setCertCourse(loadedCourses[0].title)
        }
      }

      if (stuRes.status === 'fulfilled') setStudents(stuRes.value.students || [])
      if (matRes.status === 'fulfilled') setMaterials(matRes.value.materials || [])
      if (vidRes.status === 'fulfilled') setVideos(vidRes.value.videos || [])
      if (galRes.status === 'fulfilled') setGalleryPhotos(galRes.value.photos || [])
      if (certRes.status === 'fulfilled') setCertificates(certRes.value.certificates || [])
    }

    fetchAdminData()
    return () => {
      active = false
    }
  }, [token])

  const refreshDashboard = async () => {
    if (!token) return
    try {
      const dashRes = await api.getAdminDashboard(token)
      setDashboardData(dashRes)
    } catch {
      // Ignore
    }
  }

  const handleAdminLogin = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await api.adminLogin(email, password)
      localStorage.setItem(ADMIN_TOKEN_KEY, res.token)
      setToken(res.token)
      setAdmin(res.user)
      setPassword('')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleLogout = () => {
    const currentToken = token
    localStorage.removeItem(ADMIN_TOKEN_KEY)
    setToken('')
    setAdmin(null)
    setActiveTab('overview')
    setSidebarOpen(false)
    setFormOpen(false)
    setError('')
    setStatusMsg('')
    setCourses([])
    setStudents([])
    setMaterials([])
    setVideos([])
    setGalleryPhotos([])
    setCertificates([])
    setDashboardData(null)
    if (currentToken) {
      api.adminLogout(currentToken).catch(() => {})
    }
  }

  const resetCourseForm = () => {
    setEditingCourseId(null)
    setCrsTitle('')
    setCrsCategory('Office & Basics')
    setCrsDuration('3 months')
    setCrsLevel('Beginner')
    setCrsMode('Classroom / Online')
    setCrsPrice('₹4,500')
    setCrsDesc('')
    setCrsHighlights('')
    setCrsFeatured(true)
    setCrsImage(null)
    setFormOpen(false)
  }

  const handleSaveCourse = async (e) => {
    e.preventDefault()
    setError('')
    setStatusMsg('')
    try {
      const fd = new FormData()
      fd.append('title', crsTitle)
      fd.append('category', crsCategory)
      fd.append('duration', crsDuration)
      fd.append('level', crsLevel)
      fd.append('mode', crsMode)
      fd.append('price', crsPrice)
      fd.append('description', crsDesc)
      fd.append('highlights', crsHighlights)
      fd.append('featured', String(crsFeatured))
      if (crsImage) fd.append('image', crsImage)

      if (editingCourseId) {
        const res = await api.updateCourse(token, editingCourseId, fd)
        setCourses((prev) => prev.map((c) => (c.id === editingCourseId ? res.course : c)))
        setStatusMsg(`Updated course "${res.course.title}".`)
      } else {
        const res = await api.createCourse(token, fd)
        setCourses((prev) => [res.course, ...prev])
        if (!matCourseId) setMatCourseId(res.course.id)
        setStatusMsg(`Course "${res.course.title}" added successfully.`)
      }
      resetCourseForm()
      refreshDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  const resetStudentForm = () => {
    setEditingStudentId(null)
    setStuName('')
    setStuPhone('')
    setStuEmail('')
    setStuBatch('Morning 9 AM')
    setStuPass('')
    setFormOpen(false)
  }

  const handleSaveStudent = async (e) => {
    e.preventDefault()
    setError('')
    setStatusMsg('')
    try {
      if (editingStudentId) {
        const res = await api.updateStudent(token, editingStudentId, {
          name: stuName,
          course: stuCourse,
          phone: stuPhone,
          email: stuEmail || undefined,
          batch: stuBatch,
          password: stuPass || undefined,
        })
        setStudents((prev) => prev.map((s) => (s.id === editingStudentId ? res.student : s)))
        setStatusMsg(`Updated student ${res.student.studentId}.`)
      } else {
        const res = await api.createStudent(token, {
          name: stuName,
          course: stuCourse,
          phone: stuPhone,
          email: stuEmail || undefined,
          batch: stuBatch,
          password: stuPass,
        })
        setStudents((prev) => [res.student, ...prev])
        const mailInfo = res.emailNotification?.sent
          ? ` Welcome notification sent to ${res.emailNotification.to}.`
          : ''
        setStatusMsg(
          `Student ${res.student.name} (${res.student.studentId}) has been registered.${mailInfo}`
        )
      }
      resetStudentForm()
      refreshDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  const resetMaterialForm = () => {
    setEditingMaterialId(null)
    setMatTitle('')
    setMatCategory('Notes')
    setMatDesc('')
    setMatFile(null)
    setFormOpen(false)
  }

  const handleSaveMaterial = async (e) => {
    e.preventDefault()
    setError('')
    setStatusMsg('')
    try {
      const fd = new FormData()
      fd.append('title', matTitle)
      if (courses.length > 0 && matCourseId) {
        fd.append('courseId', matCourseId)
      } else {
        fd.append('course', matCourseFallback)
      }
      fd.append('category', matCategory)
      fd.append('description', matDesc)
      if (matFile) fd.append('file', matFile)

      if (editingMaterialId) {
        const res = await api.updateMaterial(token, editingMaterialId, fd)
        setMaterials((prev) =>
          prev.map((m) => (m.id === editingMaterialId ? res.material : m))
        )
        setStatusMsg(`Updated material "${res.material.title}".`)
      } else {
        const res = await api.uploadMaterial(token, fd)
        setMaterials((prev) => [res.material, ...prev])
        setStatusMsg(
          `Uploaded PDF material "${res.material.title}" under "${res.material.course}".`
        )
      }
      resetMaterialForm()
      refreshDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  const resetVideoForm = () => {
    setEditingVideoId(null)
    setVidSourceType('youtube')
    setVidTitle('')
    setVidSection('Studio')
    setVidCategory('YouTube Channel')
    setVidCourse('')
    setVidYoutubeUrl('')
    setVidFile(null)
    setVidThumbFile(null)
    setFormOpen(false)
  }

  const handleSaveVideo = async (e) => {
    e.preventDefault()
    setError('')
    setStatusMsg('')
    setVideoUploading(true)
    try {
      if (vidSourceType === 'cloudinary' && !editingVideoId && vidFile && vidThumbFile) {
        let usedDirect = false
        try {
          const [vidSig, thumbSig] = await Promise.all([
            api.getVideoUploadSignature(token, 'video'),
            api.getVideoUploadSignature(token, 'thumbnail'),
          ])
          const [uploadedVid, uploadedThumb] = await Promise.all([
            api.uploadDirectToCloudinary(vidFile, vidSig, 'video'),
            api.uploadDirectToCloudinary(vidThumbFile, thumbSig, 'image'),
          ])
          const secs = Number(uploadedVid.duration) || 0
          const duration =
            secs > 0
              ? `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(Math.floor(secs % 60)).padStart(2, '0')}`
              : ''

          const res = await api.uploadVideo(token, {
            title: vidTitle,
            section: vidSection,
            category: vidCategory,
            course: vidCourse,
            sourceType: 'cloudinary',
            videoUrl: uploadedVid.secure_url,
            thumbnailUrl: uploadedThumb.secure_url,
            cloudinaryPublicId: uploadedVid.public_id,
            duration,
          })
          setVideos((prev) => [res.video, ...prev])
          setStatusMsg(`Uploaded video "${res.video.title}" with thumbnail.`)
          usedDirect = true
        } catch (directErr) {
          if (!String(directErr.message).includes('Route not found')) {
            throw directErr
          }
        }

        if (!usedDirect) {
          const fd = new FormData()
          fd.append('title', vidTitle)
          fd.append('section', vidSection)
          fd.append('category', vidCategory)
          fd.append('course', vidCourse)
          fd.append('sourceType', 'cloudinary')
          fd.append('video', vidFile)
          fd.append('thumbnail', vidThumbFile)
          const res = await api.uploadVideo(token, fd)
          setVideos((prev) => [res.video, ...prev])
          setStatusMsg(`Uploaded video "${res.video.title}" with thumbnail.`)
        }
      } else {
        const fd = new FormData()
        fd.append('title', vidTitle)
        fd.append('section', vidSection)
        fd.append('category', vidCategory)
        fd.append('course', vidCourse)
        fd.append('sourceType', vidSourceType)
        if (vidSourceType === 'youtube') {
          fd.append('youtubeUrl', vidYoutubeUrl)
        } else if (vidFile) {
          fd.append('video', vidFile)
        }
        if (vidThumbFile) {
          fd.append('thumbnail', vidThumbFile)
        }

        if (editingVideoId) {
          const res = await api.updateVideo(token, editingVideoId, fd)
          setVideos((prev) => prev.map((v) => (v.id === editingVideoId ? res.video : v)))
          setStatusMsg(`Updated video "${res.video.title}".`)
        } else {
          const res = await api.uploadVideo(token, fd)
          setVideos((prev) => [res.video, ...prev])
          setStatusMsg(`Added YouTube video "${res.video.title}" with thumbnail.`)
        }
      }
      resetVideoForm()
      refreshDashboard()
    } catch (err) {
      setError(err.message)
    } finally {
      setVideoUploading(false)
    }
  }

  const resetGalleryForm = () => {
    setEditingGalleryId(null)
    setGalTitle('')
    setGalCategory('Computer Lab')
    setGalCaption('')
    setGalFile(null)
    setFormOpen(false)
  }

  const resetCertForm = () => {
    setEditingCertId(null)
    setCertNo('')
    setCertStudentId('')
    setCertStudentName('')
    setCertGrade('A+')
    setCertIssueDate(new Date().toISOString().slice(0, 10))
    setCertRemarks('')
    setCertFile(null)
    setFormOpen(false)
  }

  const handleSaveCertificate = async (e) => {
    e.preventDefault()
    setError('')
    setStatusMsg('')
    try {
      const fd = new FormData()
      if (certNo.trim()) fd.append('certificateNo', certNo.trim())
      fd.append('studentId', certStudentId)
      fd.append('studentName', certStudentName)
      fd.append('course', certCourse)
      fd.append('grade', certGrade)
      fd.append('issueDate', certIssueDate)
      fd.append('remarks', certRemarks)
      if (certFile) fd.append('file', certFile)

      if (editingCertId) {
        const res = await api.updateCertificate(token, editingCertId, fd)
        setCertificates((prev) =>
          prev.map((c) => (c.id === editingCertId ? res.certificate : c))
        )
        setStatusMsg(`Updated certificate ${res.certificate.certificateNo}.`)
      } else {
        const res = await api.uploadCertificate(token, fd)
        setCertificates((prev) => [res.certificate, ...prev])
        setStatusMsg(
          `Issued certificate ${res.certificate.certificateNo} for ${res.certificate.studentName} (${res.certificate.studentId}).`
        )
      }
      resetCertForm()
      refreshDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleSaveGallery = async (e) => {
    e.preventDefault()
    setError('')
    setStatusMsg('')
    try {
      const fd = new FormData()
      fd.append('title', galTitle)
      fd.append('category', galCategory)
      fd.append('caption', galCaption)
      if (galFile) fd.append('image', galFile)

      if (editingGalleryId) {
        const res = await api.updateGalleryPhoto(token, editingGalleryId, fd)
        setGalleryPhotos((prev) =>
          prev.map((p) => (p.id === editingGalleryId ? res.photo : p))
        )
        setStatusMsg(`Updated gallery photo "${res.photo.title}".`)
      } else {
        const res = await api.uploadGalleryPhoto(token, fd)
        setGalleryPhotos((prev) => [res.photo, ...prev])
        setStatusMsg(`Uploaded gallery photo "${res.photo.title}" to Cloudinary.`)
      }
      resetGalleryForm()
      refreshDashboard()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleReplaceCredentials = async (e) => {
    e.preventDefault()
    setError('')
    setStatusMsg('')
    try {
      const res = await api.replaceAdminCredentials(token, {
        currentPassword: currPass,
        newName: newName || undefined,
        newEmail: newEmail || undefined,
        newPassword: newPass || undefined,
      })
      localStorage.setItem(ADMIN_TOKEN_KEY, res.token)
      setToken(res.token)
      setAdmin(res.user)
      setStatusMsg('Admin credentials updated successfully.')
      setCurrPass('')
      setNewName('')
      setNewEmail('')
      setNewPass('')
    } catch (err) {
      setError(err.message)
    }
  }

  if (!admin) {
    return (
      <section className="login-screen-section">
        <div className="container">
          <div className="login-panel-card">
            <div className="login-panel-brand">
              <img src={logoImg} alt="Sabira Computer Academy & Studio" className="login-panel-logo" />
              <div>
                <span className="login-panel-kicker">Sabira Computer Academy &amp; Studio</span>
                <h1>Admin Login</h1>
              </div>
            </div>
            <p className="login-panel-sub">
              Sign in with your administrator email and password to continue.
            </p>
            {error && <div className="portal-alert-error">{error}</div>}
            <form className="enquiry-form" onSubmit={handleAdminLogin}>
              <label>
                <span>Email Address</span>
                <input
                  type="email"
                  required
                  placeholder="Enter admin email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
              <label>
                <span>Password</span>
                <PasswordInput
                  required
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </label>
              <button type="submit" className="btn-primary-blue login-submit-btn">
                Sign In
              </button>
            </form>
          </div>
        </div>
      </section>
    )
  }

  const selectableCourseNames =
    courses.length > 0 ? courses.map((c) => c.title) : COURSES.map((c) => c.title)

  const navItems = [
    { id: 'overview', label: 'Dashboard', count: null },
    { id: 'courses', label: 'Courses', count: courses.length },
    { id: 'materials', label: 'Course PDFs', count: materials.length },
    { id: 'students', label: 'Students', count: students.length },
    { id: 'gallery', label: 'Gallery', count: galleryPhotos.length },
    { id: 'videos', label: 'Videos', count: videos.length },
    { id: 'certificates', label: 'Certificates', count: certificates.length },
    { id: 'account', label: 'Settings', count: null },
  ]

  const currentNav = navItems.find((item) => item.id === activeTab) || navItems[0]

  const selectTab = (id, openFormDirectly = false) => {
    setActiveTab(id)
    setSidebarOpen(false)
    setError('')
    setStatusMsg('')
    setSearchTerm('')
    setFormOpen(openFormDirectly)
  }

  const query = searchTerm.trim().toLowerCase()
  const filteredCourses = courses.filter(
    (c) => !query || c.title.toLowerCase().includes(query) || c.category.toLowerCase().includes(query)
  )
  const filteredMaterials = materials.filter(
    (m) => !query || m.title.toLowerCase().includes(query) || m.course.toLowerCase().includes(query)
  )
  const filteredStudents = students.filter(
    (s) =>
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.studentId.toLowerCase().includes(query) ||
      s.course.toLowerCase().includes(query)
  )
  const filteredVideos = videos.filter(
    (v) => !query || v.title.toLowerCase().includes(query) || v.section.toLowerCase().includes(query)
  )
  const filteredGallery = galleryPhotos.filter(
    (g) => !query || g.title.toLowerCase().includes(query) || g.category.toLowerCase().includes(query)
  )
  const filteredCertificates = certificates.filter(
    (c) =>
      !query ||
      c.certificateNo.toLowerCase().includes(query) ||
      c.studentId.toLowerCase().includes(query) ||
      c.studentName.toLowerCase().includes(query) ||
      c.course.toLowerCase().includes(query)
  )

  return (
    <div className="dash-shell">
      <aside className={`dash-sidebar ${sidebarOpen ? 'is-open' : ''}`}>
        <div className="dash-sidebar-header">
          <img src={logoImg} alt="Sabira Logo" className="dash-sidebar-logo" />
          <div>
            <strong>SABIRA</strong>
            <span>Admin Console</span>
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

        <nav className="dash-sidebar-nav" aria-label="Admin dashboard navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`dash-nav-btn ${activeTab === item.id ? 'is-active' : ''}`}
              onClick={() => selectTab(item.id)}
            >
              <span className="dash-nav-label">
                <SidebarIcon id={item.id} />
                <span>{item.label}</span>
              </span>
              {item.count !== null && <span className="dash-nav-count">{item.count}</span>}
            </button>
          ))}
        </nav>

        <div className="dash-sidebar-footer">
          <div className="dash-user-mini">
            <strong>{admin.name || 'Academy Admin'}</strong>
            <span>{admin.email}</span>
          </div>
          <div className="dash-sidebar-actions">
            <button type="button" className="dash-side-btn-ghost" onClick={() => navigate('/')}>
              View Website
            </button>
            <button type="button" className="dash-side-btn-danger" onClick={handleLogout}>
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
              <p>Sabira Computer Academy &amp; Creative Studio</p>
            </div>
          </div>

          <div className="dash-topbar-right">
            <span className="dash-status-pill">DB: {healthInfo?.database || 'SCA'}</span>
            <span className={`dash-status-pill ${healthInfo?.cloudinaryConfigured ? 'is-ok' : 'is-warn'}`}>
              Cloudinary: {healthInfo?.cloudinaryConfigured ? 'Ready' : 'Setup Needed'}
            </span>
          </div>
        </div>

        <div className="dash-content">
          {error && (
            <div className="portal-alert-error portal-alert-flex" role="alert">
              <span>{error}</span>
              <button type="button" className="alert-dismiss-btn" aria-label="Dismiss alert" onClick={() => setError('')}>
                ×
              </button>
            </div>
          )}
          {statusMsg && (
            <div className="portal-alert-success portal-alert-flex" role="status">
              <span>✓ {statusMsg}</span>
              <button type="button" className="alert-dismiss-btn" aria-label="Dismiss message" onClick={() => setStatusMsg('')}>
                ×
              </button>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="dash-overview">
              <div className="dash-kpi-grid">
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('courses')}>
                  <span className="dash-kpi-label">Total Courses</span>
                  <strong className="dash-kpi-value text-blue">
                    {dashboardData?.totals?.courses ?? courses.length}
                  </strong>
                  <span className="dash-kpi-sub">Manage courses &amp; photos →</span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('materials')}>
                  <span className="dash-kpi-label">Course PDFs</span>
                  <strong className="dash-kpi-value text-purple">
                    {dashboardData?.totals?.materials ?? materials.length}
                  </strong>
                  <span className="dash-kpi-sub">Upload PDF notes →</span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('students')}>
                  <span className="dash-kpi-label">Students</span>
                  <strong className="dash-kpi-value text-emerald">
                    {dashboardData?.totals?.students ?? students.length}
                  </strong>
                  <span className="dash-kpi-sub">
                    Active: {dashboardData?.totals?.activeStudents ?? students.filter((s) => s.isActive).length}
                  </span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('gallery')}>
                  <span className="dash-kpi-label">Gallery Photos</span>
                  <strong className="dash-kpi-value text-orange">
                    {dashboardData?.totals?.gallery ?? galleryPhotos.length}
                  </strong>
                  <span className="dash-kpi-sub">Upload lab &amp; event photos →</span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('videos')}>
                  <span className="dash-kpi-label">Studio &amp; Academy Videos</span>
                  <strong className="dash-kpi-value text-navy">
                    {dashboardData?.totals?.videos ?? videos.length}
                  </strong>
                  <span className="dash-kpi-sub">Upload videos →</span>
                </button>
                <button type="button" className="dash-kpi-card" onClick={() => selectTab('certificates')}>
                  <span className="dash-kpi-label">Certificates</span>
                  <strong className="dash-kpi-value text-emerald">
                    {dashboardData?.totals?.certificates ?? certificates.length}
                  </strong>
                  <span className="dash-kpi-sub">Issue &amp; manage certificates →</span>
                </button>
              </div>

              <div className="dash-charts-grid">
                <PieChartCard
                  title="Content Distribution"
                  subtitle="Regulated live from MongoDB (SCA)"
                  data={
                    dashboardData?.charts?.contentDistribution || [
                      { label: 'Courses', value: courses.length, color: '#1d4ed8' },
                      { label: 'Course PDFs', value: materials.length, color: '#6d28d9' },
                      { label: 'Students', value: students.length, color: '#059669' },
                      { label: 'Gallery', value: galleryPhotos.length, color: '#f97316' },
                      { label: 'Videos', value: videos.length, color: '#0f214d' },
                    ]
                  }
                  emptyLabel="Add courses, students, or media to view distribution."
                />

                <div className="dash-breakdown-wrap">
                  <div className="dash-chart-tabs">
                    {[
                      { id: 'studentsByCourse', label: 'Students / Course' },
                      { id: 'materialsByCategory', label: 'PDFs / Type' },
                      { id: 'videosBySection', label: 'Videos / Section' },
                      { id: 'galleryByCategory', label: 'Gallery / Category' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className={`dash-chart-tab ${breakdownChart === opt.id ? 'is-active' : ''}`}
                        onClick={() => setBreakdownChart(opt.id)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <PieChartCard
                    title="Category Breakdown"
                    subtitle="Live backend analytics"
                    data={dashboardData?.charts?.[breakdownChart] || []}
                    emptyLabel="No records in this category yet."
                  />
                </div>
              </div>

              <div className="dash-overview-panels">
                <div className="dash-panel">
                  <h3>Quick Actions</h3>
                  <div className="dash-quick-actions">
                    <button type="button" className="btn-primary-blue" onClick={() => selectTab('courses', true)}>
                      + Add Course
                    </button>
                    <button type="button" className="btn-outline-blue" onClick={() => selectTab('materials', true)}>
                      + Upload Course PDF
                    </button>
                    <button type="button" className="btn-outline-blue" onClick={() => selectTab('students', true)}>
                      + Create Student ID
                    </button>
                    <button type="button" className="btn-outline-blue" onClick={() => selectTab('gallery', true)}>
                      + Add Gallery Photo
                    </button>
                    <button type="button" className="btn-outline-blue" onClick={() => selectTab('videos', true)}>
                      + Add Video
                    </button>
                    <button type="button" className="btn-outline-blue" onClick={() => selectTab('certificates', true)}>
                      + Issue Certificate
                    </button>
                  </div>
                </div>

                <div className="dash-panel">
                  <h3>Account &amp; System Status</h3>
                  <ul className="dash-info-list">
                    <li>
                      <span>Admin Email:</span>
                      <strong>{admin.email}</strong>
                    </li>
                    <li>
                      <span>Credential Source:</span>
                      <strong>{admin.isSeeded ? '.env System Seeded' : 'Custom Replaced'}</strong>
                    </li>
                    <li>
                      <span>MongoDB Database:</span>
                      <strong>{healthInfo?.database || 'SCA'}</strong>
                    </li>
                    <li>
                      <span>Email Notifications:</span>
                      <strong>{healthInfo?.smtpConfigured ? 'SMTP Ready' : 'Set SMTP_PASS in .env'}</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'courses' && (
            <div className="dash-fullpage-section">
              <div className="dash-section-toolbar">
                <input
                  type="search"
                  className="crud-search-input"
                  placeholder="Search courses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-add-plus"
                  onClick={() => {
                    if (formOpen) resetCourseForm()
                    else setFormOpen(true)
                  }}
                >
                  <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
                  <span>{formOpen ? 'Back to Courses' : 'Add Course'}</span>
                </button>
              </div>

              {formOpen ? (
                <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveCourse}>
                  <div className="crud-form-head">
                    <h3>{editingCourseId ? 'Edit Course' : 'Add New Course'}</h3>
                    <button type="button" className="crud-cancel-link" onClick={resetCourseForm}>
                      Cancel
                    </button>
                  </div>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Course Title</span>
                      <input type="text" required placeholder="e.g. Tally Prime with GST" value={crsTitle} onChange={(e) => setCrsTitle(e.target.value)} />
                    </label>
                    <label>
                      <span>Category</span>
                      <select value={crsCategory} onChange={(e) => setCrsCategory(e.target.value)}>
                        {COURSE_CATEGORIES.filter((c) => c !== 'All Courses').map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </label>
                  </div>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Duration</span>
                      <input type="text" required placeholder="e.g. 3 months" value={crsDuration} onChange={(e) => setCrsDuration(e.target.value)} />
                    </label>
                    <label>
                      <span>Course Fee</span>
                      <input type="text" required placeholder="e.g. ₹6,000" value={crsPrice} onChange={(e) => setCrsPrice(e.target.value)} />
                    </label>
                  </div>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Level</span>
                      <input type="text" placeholder="Beginner / Job oriented" value={crsLevel} onChange={(e) => setCrsLevel(e.target.value)} />
                    </label>
                    <label>
                      <span>Training Mode</span>
                      <input type="text" placeholder="Classroom / Online" value={crsMode} onChange={(e) => setCrsMode(e.target.value)} />
                    </label>
                  </div>
                  <label>
                    <span>Description</span>
                    <textarea rows="2" placeholder="Short overview..." value={crsDesc} onChange={(e) => setCrsDesc(e.target.value)} />
                  </label>
                  <label>
                    <span>Syllabus Highlights (one per line)</span>
                    <textarea rows="3" placeholder="MS Word & Excel&#10;Practical lab hours" value={crsHighlights} onChange={(e) => setCrsHighlights(e.target.value)} />
                  </label>
                  <label>
                    <span>Course Photo {editingCourseId ? '(optional to replace)' : '(JPG, PNG, WebP)'}</span>
                    <input type="file" accept="image/*" onChange={(e) => setCrsImage(e.target.files?.[0] || null)} />
                  </label>
                  <label className="admin-checkbox-row">
                    <input type="checkbox" checked={crsFeatured} onChange={(e) => setCrsFeatured(e.target.checked)} />
                    <span>Show in Popular Courses on Home</span>
                  </label>
                  <button type="submit" className="btn-primary-blue">
                    {editingCourseId ? 'Save Course Changes' : 'Publish Course'}
                  </button>
                </form>
              ) : (
                <div className="portal-list-panel">
                  {filteredCourses.length === 0 ? (
                    <p className="portal-empty">No courses added yet. Click &quot;+ Add Course&quot; to create one.</p>
                  ) : (
                    <div className="dash-fullpage-grid">
                      {filteredCourses.map((c) => (
                        <article key={c.id} className="dash-item-card">
                          {c.imageUrl && (
                            <img src={c.imageUrl} alt={c.title} className="dash-item-cover" />
                          )}
                          <div className="dash-item-body">
                            <span className="modal-badge">{c.category}</span>
                            <h4>{c.title}</h4>
                            <p>{c.duration} · {c.mode} · <strong>{c.price}</strong></p>
                            <div className="admin-actions-row">
                              <button
                                type="button"
                                className="btn-action-edit"
                                onClick={() => {
                                  setEditingCourseId(c.id)
                                  setCrsTitle(c.title)
                                  setCrsCategory(c.category)
                                  setCrsDuration(c.duration)
                                  setCrsLevel(c.level || '')
                                  setCrsMode(c.mode || '')
                                  setCrsPrice(c.price)
                                  setCrsDesc(c.description || '')
                                  setCrsHighlights((c.highlights || []).join('\n'))
                                  setCrsFeatured(Boolean(c.featured))
                                  setFormOpen(true)
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn-action-delete"
                                onClick={async () => {
                                  try {
                                    await api.deleteCourse(token, c.id)
                                    setCourses((prev) => prev.filter((item) => item.id !== c.id))
                                    setStatusMsg(`Course "${c.title}" has been deleted.`)
                                    refreshDashboard()
                                  } catch (err) {
                                    setError(err.message)
                                  }
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="dash-fullpage-section">
              <div className="dash-section-toolbar">
                <input
                  type="search"
                  className="crud-search-input"
                  placeholder="Search PDFs by title or course..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-add-plus"
                  onClick={() => {
                    if (formOpen) resetMaterialForm()
                    else setFormOpen(true)
                  }}
                >
                  <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
                  <span>{formOpen ? 'Back to Course PDFs' : 'Add Course PDF'}</span>
                </button>
              </div>

              {formOpen ? (
                <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveMaterial}>
                  <div className="crud-form-head">
                    <h3>{editingMaterialId ? 'Edit Course PDF' : 'Upload PDF Under Course'}</h3>
                    <button type="button" className="crud-cancel-link" onClick={resetMaterialForm}>
                      Cancel
                    </button>
                  </div>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Select Course</span>
                      {courses.length > 0 ? (
                        <select value={matCourseId} onChange={(e) => setMatCourseId(e.target.value)}>
                          {courses.map((c) => (
                            <option key={c.id} value={c.id}>{c.title}</option>
                          ))}
                        </select>
                      ) : (
                        <select value={matCourseFallback} onChange={(e) => setMatCourseFallback(e.target.value)}>
                          {COURSES.map((c) => (
                            <option key={c.id} value={c.title}>{c.title}</option>
                          ))}
                        </select>
                      )}
                    </label>
                    <label>
                      <span>Category</span>
                      <select value={matCategory} onChange={(e) => setMatCategory(e.target.value)}>
                        <option value="Notes">Notes</option>
                        <option value="Assignment">Assignment</option>
                        <option value="Lab Guide">Lab Guide</option>
                        <option value="Syllabus">Syllabus</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    <span>Material Title</span>
                    <input type="text" required placeholder="e.g. Chapter 1 Notes PDF" value={matTitle} onChange={(e) => setMatTitle(e.target.value)} />
                  </label>
                  <label>
                    <span>Description</span>
                    <textarea rows="2" value={matDesc} onChange={(e) => setMatDesc(e.target.value)} />
                  </label>
                  <label>
                    <span>PDF / Document File {editingMaterialId ? '(optional to replace)' : ''}</span>
                    <input type="file" accept=".pdf,application/pdf,.doc,.docx,.ppt,.pptx,.zip,image/*" required={!editingMaterialId} onChange={(e) => setMatFile(e.target.files?.[0] || null)} />
                  </label>
                  <button type="submit" className="btn-primary-blue">
                    {editingMaterialId ? 'Save PDF Changes' : 'Upload PDF to Course'}
                  </button>
                </form>
              ) : (
                <div className="portal-list-panel">
                  {filteredMaterials.length === 0 ? (
                    <p className="portal-empty">No study materials found. Click &quot;+ Add Course PDF&quot; to upload.</p>
                  ) : (
                    <div className="admin-list">
                      {filteredMaterials.map((m) => (
                        <div key={m.id} className="admin-list-item">
                          <div>
                            <strong>{m.title}</strong> <span className="modal-badge">{m.category}</span>
                            <p>Course: {m.course}</p>
                          </div>
                          <div className="admin-actions-row">
                            <a href={m.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-action-view">
                              Open
                            </a>
                            <button
                              type="button"
                              className="btn-action-edit"
                              onClick={() => {
                                setEditingMaterialId(m.id)
                                setMatTitle(m.title)
                                setMatCategory(m.category)
                                setMatDesc(m.description || '')
                                if (m.courseId) setMatCourseId(m.courseId)
                                else setMatCourseFallback(m.course)
                                setFormOpen(true)
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn-action-delete"
                              onClick={async () => {
                                try {
                                  await api.deleteMaterial(token, m.id)
                                  setMaterials((prev) => prev.filter((item) => item.id !== m.id))
                                  setStatusMsg(`Study material "${m.title}" has been deleted.`)
                                  refreshDashboard()
                                } catch (err) {
                                  setError(err.message)
                                }
                              }}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'students' && (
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
                                    onClick={async () => {
                                      try {
                                        const res = await api.updateStudentStatus(token, s.id, !s.isActive)
                                        setStudents((prev) =>
                                          prev.map((item) => (item.id === s.id ? res.student : item))
                                        )
                                        setStatusMsg(
                                          `Student ${s.studentId} is now ${res.student.isActive ? 'Active' : 'Inactive'}.`
                                        )
                                        refreshDashboard()
                                      } catch (err) {
                                        setError(err.message)
                                      }
                                    }}
                                  >
                                    {s.isActive ? 'Deactivate' : 'Activate'}
                                  </button>
                                  <button
                                    type="button"
                                    className="btn-action-delete"
                                    onClick={async () => {
                                      try {
                                        await api.deleteStudent(token, s.id)
                                        setStudents((prev) => prev.filter((item) => item.id !== s.id))
                                        setStatusMsg(`Student ${s.name} (${s.studentId}) has been removed.`)
                                        refreshDashboard()
                                      } catch (err) {
                                        setError(err.message)
                                      }
                                    }}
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
          )}

          {activeTab === 'videos' && (
            <div className="dash-fullpage-section">
              <div className="dash-section-toolbar">
                <div className="category-tabs" style={{ marginBottom: 0 }}>
                  <button
                    type="button"
                    className={`category-tab ${videoListTab === 'youtube' ? 'is-active' : ''}`}
                    onClick={() => {
                      setVideoListTab('youtube')
                      setVidSourceType('youtube')
                    }}
                  >
                    YouTube Videos ({filteredVideos.filter((v) => v.sourceType === 'youtube').length})
                  </button>
                  <button
                    type="button"
                    className={`category-tab ${videoListTab === 'cloudinary' ? 'is-active' : ''}`}
                    onClick={() => {
                      setVideoListTab('cloudinary')
                      setVidSourceType('cloudinary')
                    }}
                  >
                    Uploaded Videos ({filteredVideos.filter((v) => v.sourceType !== 'youtube').length})
                  </button>
                </div>

                <div className="admin-actions-row">
                  <input
                    type="search"
                    className="crud-search-input"
                    placeholder="Search videos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn-add-plus"
                    onClick={() => {
                      if (formOpen) {
                        resetVideoForm()
                      } else {
                        setVidSourceType(videoListTab)
                        setFormOpen(true)
                      }
                    }}
                  >
                    <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
                    <span>
                      {formOpen
                        ? 'Back to Videos'
                        : videoListTab === 'youtube'
                          ? 'Add YouTube Video'
                          : 'Upload Video'}
                    </span>
                  </button>
                </div>
              </div>

              {formOpen ? (
                <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveVideo}>
                  <div className="crud-form-head">
                    <h3>
                      {editingVideoId
                        ? 'Edit Video'
                        : vidSourceType === 'youtube'
                          ? 'Add YouTube Video'
                          : 'Upload Video (Cloudinary)'}
                    </h3>
                    <button type="button" className="crud-cancel-link" onClick={resetVideoForm}>
                      Cancel
                    </button>
                  </div>

                  <div className="category-tabs" style={{ marginBottom: '4px' }}>
                    <button
                      type="button"
                      className={`category-tab ${vidSourceType === 'youtube' ? 'is-active' : ''}`}
                      onClick={() => setVidSourceType('youtube')}
                    >
                      YouTube Video URL
                    </button>
                    <button
                      type="button"
                      className={`category-tab ${vidSourceType === 'cloudinary' ? 'is-active' : ''}`}
                      onClick={() => setVidSourceType('cloudinary')}
                    >
                      Upload File (Cloudinary)
                    </button>
                  </div>

                  <label>
                    <span>Video Title</span>
                    <input type="text" required placeholder="e.g. Weekly Studio Vlog" value={vidTitle} onChange={(e) => setVidTitle(e.target.value)} />
                  </label>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Section</span>
                      <select value={vidSection} onChange={(e) => setVidSection(e.target.value)}>
                        <option value="Studio">Creative Studio</option>
                        <option value="Academy">Academy Lecture</option>
                      </select>
                    </label>
                    <label>
                      <span>Category</span>
                      <input type="text" value={vidCategory} onChange={(e) => setVidCategory(e.target.value)} />
                    </label>
                  </div>
                  <label>
                    <span>Course (for Academy Lectures)</span>
                    <input type="text" placeholder="Optional" value={vidCourse} onChange={(e) => setVidCourse(e.target.value)} />
                  </label>

                  {vidSourceType === 'youtube' ? (
                    <div className="crud-form-row-2">
                      <label>
                        <span>YouTube Video Link</span>
                        <input
                          type="url"
                          required
                          placeholder="https://www.youtube.com/watch?v=..."
                          value={vidYoutubeUrl}
                          onChange={(e) => setVidYoutubeUrl(e.target.value)}
                        />
                      </label>
                      <label>
                        <span>Custom Thumbnail (optional, auto from YouTube)</span>
                        <input type="file" accept="image/*" onChange={(e) => setVidThumbFile(e.target.files?.[0] || null)} />
                      </label>
                    </div>
                  ) : (
                    <div className="crud-form-row-2">
                      <label>
                        <span>Video File {editingVideoId ? '(optional to replace)' : '(MP4, WebM, MOV)'}</span>
                        <input type="file" accept="video/*" required={!editingVideoId} onChange={(e) => setVidFile(e.target.files?.[0] || null)} />
                      </label>
                      <label>
                        <span>Video Thumbnail Image {editingVideoId ? '(optional)' : '(Required to publish)'}</span>
                        <input type="file" accept="image/*" required={!editingVideoId} onChange={(e) => setVidThumbFile(e.target.files?.[0] || null)} />
                      </label>
                    </div>
                  )}

                  <button type="submit" className="btn-primary-blue" disabled={videoUploading}>
                    {videoUploading
                      ? 'Uploading to Cloudinary...'
                      : editingVideoId
                        ? 'Save Video Changes'
                        : 'Publish Video'}
                  </button>
                </form>
              ) : (
                <div className="portal-list-panel">
                  {filteredVideos.filter((v) =>
                    videoListTab === 'youtube'
                      ? v.sourceType === 'youtube'
                      : v.sourceType !== 'youtube'
                  ).length === 0 ? (
                    <p className="portal-empty">
                      No {videoListTab === 'youtube' ? 'YouTube' : 'uploaded'} videos yet. Click the + button to add one.
                    </p>
                  ) : (
                    <div className="dash-fullpage-grid">
                      {filteredVideos
                        .filter((v) =>
                          videoListTab === 'youtube'
                            ? v.sourceType === 'youtube'
                            : v.sourceType !== 'youtube'
                        )
                        .map((v) => {
                          const thumbSrc =
                            v.thumbnailUrl ||
                            (v.videoUrl ? v.videoUrl.replace(/\.[^/.]+$/, '.jpg') : '')
                          return (
                            <article key={v.id} className="dash-item-card">
                              <div className="admin-video-thumb-wrap">
                                {thumbSrc ? (
                                  <img src={thumbSrc} alt={v.title} className="dash-item-cover" />
                                ) : (
                                  <div className="admin-video-placeholder">Video Preview</div>
                                )}
                                <span className="admin-video-icon-badge" aria-label="Video">
                                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <polygon points="7 4 20 12 7 20 7 4" />
                                  </svg>
                                </span>
                              </div>
                              <div className="dash-item-body">
                                <span className="modal-badge">
                                  {v.sourceType === 'youtube' ? 'YouTube' : 'Cloudinary'} · {v.section}
                                </span>
                                <h4>{v.title}</h4>
                                <p>{v.category}{v.course ? ` · ${v.course}` : ''}</p>
                                <div className="admin-actions-row">
                                  <button
                                    type="button"
                                    className="btn-action-edit"
                                    onClick={() => {
                                      setEditingVideoId(v.id)
                                      setVidSourceType(v.sourceType || 'cloudinary')
                                      setVidTitle(v.title)
                                      setVidSection(v.section)
                                      setVidCategory(v.category || 'Creative Studio')
                                      setVidCourse(v.course || '')
                                      setVidYoutubeUrl(v.youtubeUrl || '')
                                      setFormOpen(true)
                                    }}
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    className="btn-action-delete"
                                    onClick={async () => {
                                      try {
                                        await api.deleteVideo(token, v.id)
                                        setVideos((prev) => prev.filter((item) => item.id !== v.id))
                                        setStatusMsg(`Video "${v.title}" has been deleted.`)
                                        refreshDashboard()
                                      } catch (err) {
                                        setError(err.message)
                                      }
                                    }}
                                  >
                                    Delete
                                  </button>
                                </div>
                              </div>
                            </article>
                          )
                        })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="dash-fullpage-section">
              <div className="dash-section-toolbar">
                <input
                  type="search"
                  className="crud-search-input"
                  placeholder="Search gallery photos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-add-plus"
                  onClick={() => {
                    if (formOpen) resetGalleryForm()
                    else setFormOpen(true)
                  }}
                >
                  <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
                  <span>{formOpen ? 'Back to Gallery' : 'Add Photo'}</span>
                </button>
              </div>

              {formOpen ? (
                <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveGallery}>
                  <div className="crud-form-head">
                    <h3>{editingGalleryId ? 'Edit Gallery Photo' : 'Upload Gallery Photo'}</h3>
                    <button type="button" className="crud-cancel-link" onClick={resetGalleryForm}>
                      Cancel
                    </button>
                  </div>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Photo Title</span>
                      <input type="text" required placeholder="e.g. Computer Lab Practical Batch" value={galTitle} onChange={(e) => setGalTitle(e.target.value)} />
                    </label>
                    <label>
                      <span>Category</span>
                      <select value={galCategory} onChange={(e) => setGalCategory(e.target.value)}>
                        <option value="Computer Lab">Computer Lab</option>
                        <option value="Creative Studio">Creative Studio</option>
                        <option value="Events">Events</option>
                      </select>
                    </label>
                  </div>
                  <label>
                    <span>Caption (Optional)</span>
                    <textarea rows="2" placeholder="Short caption..." value={galCaption} onChange={(e) => setGalCaption(e.target.value)} />
                  </label>
                  <label>
                    <span>Photo {editingGalleryId ? '(optional to replace)' : '(JPG, PNG, WebP)'}</span>
                    <input type="file" accept="image/*" required={!editingGalleryId} onChange={(e) => setGalFile(e.target.files?.[0] || null)} />
                  </label>
                  <button type="submit" className="btn-primary-blue">
                    {editingGalleryId ? 'Save Photo Changes' : 'Upload Gallery Photo'}
                  </button>
                </form>
              ) : (
                <div className="portal-list-panel">
                  {filteredGallery.length === 0 ? (
                    <p className="portal-empty">No gallery photos found. Click &quot;+ Add Photo&quot; to upload.</p>
                  ) : (
                    <div className="dash-fullpage-grid">
                      {filteredGallery.map((p) => (
                        <article key={p.id} className="dash-item-card">
                          <img src={p.imageUrl} alt={p.title} className="dash-item-cover" />
                          <div className="dash-item-body">
                            <span className="modal-badge">{p.category}</span>
                            <h4>{p.title}</h4>
                            {p.caption && <p>{p.caption}</p>}
                            <div className="admin-actions-row">
                              <button
                                type="button"
                                className="btn-action-edit"
                                onClick={() => {
                                  setEditingGalleryId(p.id)
                                  setGalTitle(p.title)
                                  setGalCategory(p.category)
                                  setGalCaption(p.caption || '')
                                  setFormOpen(true)
                                }}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn-action-delete"
                                onClick={async () => {
                                  try {
                                    await api.deleteGalleryPhoto(token, p.id)
                                    setGalleryPhotos((prev) => prev.filter((item) => item.id !== p.id))
                                    setStatusMsg(`Gallery photo "${p.title}" has been deleted.`)
                                    refreshDashboard()
                                  } catch (err) {
                                    setError(err.message)
                                  }
                                }}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="dash-fullpage-section">
              <div className="dash-section-toolbar">
                <input
                  type="search"
                  className="crud-search-input"
                  placeholder="Search certificates by ID, student name, course, or cert no..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-add-plus"
                  onClick={() => {
                    if (formOpen) resetCertForm()
                    else setFormOpen(true)
                  }}
                >
                  <span aria-hidden="true">{formOpen ? '←' : '+'}</span>
                  <span>{formOpen ? 'Back to Certificates' : 'Add Certificate'}</span>
                </button>
              </div>

              {formOpen ? (
                <form className="contact-form-card enquiry-form dash-fullpage-form" onSubmit={handleSaveCertificate}>
                  <div className="crud-form-head">
                    <h3>{editingCertId ? 'Edit Student Certificate' : 'Issue & Upload Certificate'}</h3>
                    <button type="button" className="crud-cancel-link" onClick={resetCertForm}>
                      Cancel
                    </button>
                  </div>
                  {students.length > 0 && (
                    <label>
                      <span>Quick-Fill from Registered Student (Optional)</span>
                      <select
                        value=""
                        onChange={(e) => {
                          const selected = students.find((s) => s.studentId === e.target.value)
                          if (selected) {
                            setCertStudentId(selected.studentId)
                            setCertStudentName(selected.name)
                            setCertCourse(selected.course)
                          }
                        }}
                      >
                        <option value="">-- Select registered student to auto-fill --</option>
                        {students.map((s) => (
                          <option key={s.id} value={s.studentId}>
                            {s.studentId} — {s.name} ({s.course})
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <div className="crud-form-row-2">
                    <label>
                      <span>Student ID</span>
                      <input
                        type="text"
                        required
                        placeholder="e.g. SCA-2026-0001"
                        value={certStudentId}
                        onChange={(e) => setCertStudentId(e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Student Full Name</span>
                      <input
                        type="text"
                        required
                        placeholder="Enter student full name"
                        value={certStudentName}
                        onChange={(e) => setCertStudentName(e.target.value)}
                      />
                    </label>
                  </div>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Course</span>
                      <select value={certCourse} onChange={(e) => setCertCourse(e.target.value)}>
                        {selectableCourseNames.map((name) => (
                          <option key={name} value={name}>{name}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      <span>Certificate Number (Optional — auto-generated if blank)</span>
                      <input
                        type="text"
                        placeholder="e.g. SCA-CERT-2026-0001"
                        value={certNo}
                        onChange={(e) => setCertNo(e.target.value)}
                      />
                    </label>
                  </div>
                  <div className="crud-form-row-2">
                    <label>
                      <span>Grade / Result</span>
                      <input
                        type="text"
                        placeholder="e.g. A+ / Distinction"
                        value={certGrade}
                        onChange={(e) => setCertGrade(e.target.value)}
                      />
                    </label>
                    <label>
                      <span>Issue Date</span>
                      <input
                        type="date"
                        value={certIssueDate}
                        onChange={(e) => setCertIssueDate(e.target.value)}
                      />
                    </label>
                  </div>
                  <label>
                    <span>Remarks (Optional)</span>
                    <input
                      type="text"
                      placeholder="e.g. Completed with 94% practical score"
                      value={certRemarks}
                      onChange={(e) => setCertRemarks(e.target.value)}
                    />
                  </label>
                  <label>
                    <span>Certificate File {editingCertId ? '(optional to replace)' : '(PDF, JPG, PNG, WebP)'}</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf,image/*"
                      required={!editingCertId}
                      onChange={(e) => setCertFile(e.target.files?.[0] || null)}
                    />
                  </label>
                  <button type="submit" className="btn-primary-blue">
                    {editingCertId ? 'Save Certificate Changes' : 'Upload & Issue Certificate'}
                  </button>
                </form>
              ) : (
                <div className="portal-list-panel">
                  {filteredCertificates.length === 0 ? (
                    <p className="portal-empty">No certificates issued yet. Click &quot;+ Add Certificate&quot; to upload one.</p>
                  ) : (
                    <div className="admin-table-wrap">
                      <table className="admin-data-table">
                        <thead>
                          <tr>
                            <th>Cert No</th>
                            <th>Student ID</th>
                            <th>Student Name</th>
                            <th>Course</th>
                            <th>Grade</th>
                            <th>Issue Date</th>
                            <th>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredCertificates.map((c) => (
                            <tr key={c.id}>
                              <td><strong>{c.certificateNo}</strong></td>
                              <td>{c.studentId}</td>
                              <td>{c.studentName}</td>
                              <td>{c.course}</td>
                              <td>{c.grade || 'A+'}</td>
                              <td>{c.issueDate ? String(c.issueDate).slice(0, 10) : '-'}</td>
                              <td>
                                <div className="admin-actions-row">
                                  <a
                                    href={c.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-action-open"
                                  >
                                    Open
                                  </a>
                                  <button
                                    type="button"
                                    className="btn-action-edit"
                                    onClick={() => {
                                      setEditingCertId(c.id)
                                      setCertNo(c.certificateNo || '')
                                      setCertStudentId(c.studentId || '')
                                      setCertStudentName(c.studentName || '')
                                      setCertCourse(c.course || selectableCourseNames[0])
                                      setCertGrade(c.grade || 'A+')
                                      setCertIssueDate(c.issueDate ? String(c.issueDate).slice(0, 10) : '')
                                      setCertRemarks(c.remarks || '')
                                      setCertFile(null)
                                      setFormOpen(true)
                                    }}
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    className="btn-action-delete"
                                    onClick={async () => {
                                      try {
                                        await api.deleteCertificate(token, c.id)
                                        setCertificates((prev) => prev.filter((item) => item.id !== c.id))
                                        setStatusMsg(`Certificate "${c.certificateNo}" has been deleted.`)
                                        refreshDashboard()
                                      } catch (err) {
                                        setError(err.message)
                                      }
                                    }}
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
          )}

          {activeTab === 'account' && (
            <div className="portal-auth-card" style={{ margin: 0 }}>
              <h3>Replace Admin Name, Email or Password</h3>
              <form className="enquiry-form" onSubmit={handleReplaceCredentials}>
                <label>
                  <span>Current Password</span>
                  <PasswordInput
                    required
                    placeholder="Enter current password"
                    value={currPass}
                    onChange={(e) => setCurrPass(e.target.value)}
                  />
                </label>
                <label>
                  <span>New Name (optional)</span>
                  <input type="text" placeholder={admin.name || 'Academy Admin'} value={newName} onChange={(e) => setNewName(e.target.value)} />
                </label>
                <label>
                  <span>New Email (optional)</span>
                  <input type="email" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />
                </label>
                <label>
                  <span>New Password (optional, min 8 chars)</span>
                  <PasswordInput
                    minLength={8}
                    placeholder="Enter new password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                  />
                </label>
                <button type="submit" className="btn-primary-blue">Update Admin Credentials</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardPage
