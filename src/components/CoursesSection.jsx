import { useState } from 'react'
import { COURSE_CATEGORIES, COURSES } from '../data/siteData'
import { useRouter } from '../routerContext'

function CoursesSection({ onEnquireCourse, previewOnly = false }) {
  const { navigate } = useRouter()
  const [activeCategory, setActiveCategory] = useState('All Courses')
  const [selectedCourse, setSelectedCourse] = useState(null)

  const visibleCourses = previewOnly
    ? COURSES.filter((course) => course.featured)
    : activeCategory === 'All Courses'
      ? COURSES
      : COURSES.filter((course) => course.category === activeCategory)

  return (
    <section className="courses-section" id="courses">
      <div className="container">
        <div className="section-header-row">
          <div>
            <h2 className="section-heading">
              {previewOnly ? 'Popular courses' : 'Academy Course Catalog'}
            </h2>
            <p className="section-subheading">
              {previewOnly
                ? 'Job-oriented computer and creative courses with practical lab training.'
                : 'Filter by category to explore classroom and online training programs.'}
            </p>
          </div>

          {previewOnly && (
            <button
              type="button"
              className="btn-outline-blue"
              onClick={() => navigate('/academy')}
            >
              View all courses
            </button>
          )}
        </div>

        {!previewOnly && (
          <div className="category-tabs" role="tablist" aria-label="Course categories">
            {COURSE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`category-tab ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className="courses-grid">
          {visibleCourses.map((course) => (
            <article key={course.id} className="course-card">
              <div className="course-thumb" aria-hidden="true">
                <span className="course-category-pill">{course.category}</span>
                <span>Course photo</span>
              </div>
              <div className="course-body">
                <div className="course-mode-tag">{course.mode}</div>
                <h3>{course.title}</h3>
                <p className="course-meta">
                  {course.duration} · {course.level}
                </p>
                <p className="course-price">{course.price}</p>
                <div className="course-card-actions">
                  <button
                    type="button"
                    className="course-details-link"
                    onClick={() => setSelectedCourse(course)}
                  >
                    View details
                  </button>
                  <button
                    type="button"
                    className="course-enquire-mini"
                    onClick={() => onEnquireCourse(`Course: ${course.title}`)}
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCourse && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          onClick={() => setSelectedCourse(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="modal-badge">
                  {selectedCourse.duration} · {selectedCourse.level} · {selectedCourse.mode}
                </span>
                <h3 id="course-modal-title">{selectedCourse.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label="Close course details"
                onClick={() => setSelectedCourse(null)}
              >
                ×
              </button>
            </div>

            <p className="modal-description">{selectedCourse.description}</p>

            <div className="modal-highlights">
              <h4>What you will learn</h4>
              <ul>
                {selectedCourse.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="modal-footer">
              <span className="modal-price">{selectedCourse.price}</span>
              <button
                type="button"
                className="btn-primary-blue"
                onClick={() => {
                  const title = selectedCourse.title
                  setSelectedCourse(null)
                  onEnquireCourse(`Course: ${title}`)
                }}
              >
                Enquire for this course
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CoursesSection
