import { useState } from "react";
import "./App.css";

const courses = [
  {
    icon: "💻",
    category: "Development",
    title: "Full Stack Web Development",
    description: "Learn HTML, CSS, JavaScript and React.",
    color: "blue",
  },
  {
    icon: "🎨",
    category: "Design",
    title: "UI/UX Design Masterclass",
    description: "Design modern and user-friendly interfaces.",
    color: "pink",
  },
  {
    icon: "📊",
    category: "Data Science",
    title: "Data Science Fundamentals",
    description: "Explore data, Python and analytics.",
    color: "green",
  },
  {
    icon: "🤖",
    category: "Technology",
    title: "Artificial Intelligence",
    description: "Discover AI and intelligent technologies.",
    color: "blue",
  },
  {
    icon: "📱",
    category: "Development",
    title: "Mobile App Development",
    description: "Build powerful mobile applications.",
    color: "pink",
  },
];

function App() {
  const [category, setCategory] = useState("All Courses");
  const [currentSlide, setCurrentSlide] = useState(0);

  const filteredCourses = courses.filter(
    (course) => category === "All Courses" || course.category === category,
  );

  const maxSlide = Math.max(0, filteredCourses.length - 3);

  const visibleCourses = filteredCourses.slice(currentSlide, currentSlide + 3);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">EduExplore.</h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="nav-btn">Get Started</button>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="tag">LEARN · GROW · SUCCEED</span>

          <h1>
            Build Your Future
            <br />
            With the Right Skills.
          </h1>

          <p>
            Explore the courses you love and unlock new opportunities with
            expert-led learning.
          </p>

          <button
            className="explore-btn"
            onClick={() =>
              document.getElementById("courses").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Courses →
          </button>
        </div>

        <div className="hero-card">
          <div className="hero-icon">🎓</div>
          <h3>Learning never stops.</h3>
          <p>Upgrade your skills. Upgrade your future.</p>
        </div>
      </section>

      {/* Courses Section */}
      <section className="courses" id="courses">
        <div className="course-header">
          <div>
            <span className="tag">OUR COURSES</span>
            <h2>Explore Popular Courses</h2>
          </div>

          {/* Dropdown */}
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setCurrentSlide(0);
            }}
          >
            <option value="All Courses">All Courses</option>
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Data Science">Data Science</option>
            <option value="Technology">Technology</option>
          </select>
        </div>

        {/* Carousel */}
        <div className="course-cards">
          {visibleCourses.map((course, index) => (
            <div className="course-card" key={course.title}>
              <div className={`course-icon ${course.color}`}>{course.icon}</div>

              <span>{course.category}</span>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <button>View Course →</button>
            </div>
          ))}
        </div>

        {/* Carousel Buttons */}
        <div className="carousel-controls">
          <button
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
          >
            ← Previous
          </button>

          <span className="slide-number">
            {currentSlide + 1} / {maxSlide + 1}
          </span>

          <button
            onClick={() =>
              setCurrentSlide((prev) => Math.min(maxSlide, prev + 1))
            }
            disabled={currentSlide === maxSlide}
          >
            Next →
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact">
        <h2>EduExplore.</h2>
        <p>Learn today. Lead tomorrow.</p>
      </footer>
    </div>
  );
}

export default App;
