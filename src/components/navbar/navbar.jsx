import { Link } from "react-router-dom";
import { useState } from "react";
import "./navbar.css";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  // const handleDropdownToggle = (dropdown) => {
  //   setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  // };

  const closeDropdown = () => {
    setActiveDropdown(null);
  };


  // Projects dropdown items
  const projectsDropdown = [
    { title: "Ongoing Projects", path: "/projects/current", icon: "🚧" },
    { title: "Completed Projects", path: "/projects/completed", icon: "✅" },
  ];

  //Project Solutions dropdown items
  const OurSolutionsDropdown = [
    { title: "Design & Build", path: "/services/design-build", icon: "💻" },
    { title: "PreConstruction Planning", path: "/Our Solutions/preconstruction", icon: "📱" },
    { title: "Sustainable Construction", path: "/Our Solutions/green-building", icon: "☁️" },
    { title: "Renovation Solutions", path: "/Our Solutions/renovation", icon: "🤖" },
    { title: "Pro. Project management", path: "/Our Solutions/ project-management", icon: "🌐" },
    { title: "IT Solutions and Supply", path: "/ Our Solutions/IT solutions", icon: "🔒" },
    { title: "Consulting", path: "/Our Solutions/consulting", icon: "🧠" },
    { title: "software Deployement for required building skills", path: "/Our Solutions/custom-solutions", icon: "⚙️" },
  ];

  return (
    <nav className="construction-navbar">
      <div className="navbar-container">
        {/* Logo/Brand */}
        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            <span className="brand-icon"> </span>
            <span className="brand-text">NALOT</span>
            <span className="brand-subtitle">MULTISYSTEMS</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="navbar-menu">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className="nav-link" onClick={closeDropdown}>
                <span className="link-text">Home</span>
                <div className="link-underline"></div>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className="nav-link" onClick={closeDropdown}>
                <span className="link-text">About</span>
                <div className="link-underline"></div>
              </Link>
            </li>
            <li className="nav-item dropdown-item">
              <button
                className={`nav-link dropdown-trigger ${
                  activeDropdown === "our-solutions" ? "active" : ""
                }`}
                onMouseEnter={() => setActiveDropdown("our-solutions")}
                onMouseLeave={closeDropdown}
              >
                <span className="link-text">Our Solutions</span>
                <span
                  className={`dropdown-arrow ${
                    activeDropdown === "our-solutions" ? "rotated" : ""
                  }`}
                >
                  ▼
                </span>
                <div className="link-underline"></div>
              </button>
              <div
                className={`dropdown-menu ${
                  activeDropdown === "our-solutions" ? "open" : ""
                }`}
                onMouseEnter={() => setActiveDropdown("our-solutions")}
                onMouseLeave={closeDropdown}
              >
                {OurSolutionsDropdown.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    className="dropdown-link"
                    onClick={closeDropdown}
                  >
                    <span className="dropdown-icon">{item.icon}</span>
                    <span className="dropdown-text">{item.title}</span>
                  </Link>
                ))}
              </div>
            </li>
            <li className="nav-item dropdown-item">
              <button
                className={`nav-link dropdown-trigger ${
                  activeDropdown === "projects" ? "active" : ""
                }`}
                onMouseEnter={() => setActiveDropdown("projects")}
                onMouseLeave={closeDropdown}
              >
                <span className="link-text">Projects</span>
                <span
                  className={`dropdown-arrow ${
                    activeDropdown === "projects" ? "rotated" : ""
                  }`}
                >
                  ▼
                </span>
                <div className="link-underline"></div>
              </button>
              <div
                className={`dropdown-menu ${
                  activeDropdown === "projects" ? "open" : ""
                }`}
                onMouseEnter={() => setActiveDropdown("projects")}
                onMouseLeave={closeDropdown}
              >
                {projectsDropdown.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    className="dropdown-link"
                    onClick={closeDropdown}
                  >
                    <span className="dropdown-icon">{item.icon}</span>
                    <span className="dropdown-text">{item.title}</span>
                  </Link>
                ))}
              </div>
            </li>
            <li className="nav-item">
              <Link
                to="/contact"
                className="nav-link contact-cta"
                onClick={closeDropdown}
              >
                <span className="link-text">Contact</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`mobile-menu-button ${isMobileMenuOpen ? "open" : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        <ul className="mobile-nav-list">
          <li className="mobile-nav-item">
            <Link to="/" className="mobile-nav-link" onClick={closeMobileMenu}>
              🏠 Home
            </Link>
          </li>
          <li className="mobile-nav-item">
            <Link
              to="/about"
              className="mobile-nav-link"
              onClick={closeMobileMenu}
            >
              ℹ️ About
            </Link>
          </li>
          <li className="mobile-nav-item mobile-dropdown">
            <button
              className={`mobile-nav-link dropdown-trigger ${
                activeDropdown === "mobile-services" ? "active" : ""
              }`}
              onClick={() => handleDropdownToggle("mobile-services")}
            >
              🔧 Services
              <span
                className={`mobile-dropdown-arrow ${
                  activeDropdown === "mobile-services" ? "rotated" : ""
                }`}
              >
                ▼
              </span>
            </button>
            <div
              className={`mobile-dropdown-menu ${
                activeDropdown === "mobile-services" ? "open" : ""
              }`}
            ></div>
          </li>
          <li className="mobile-nav-item mobile-dropdown">
            <button
              className={`mobile-nav-link dropdown-trigger ${
                activeDropdown === "mobile-projects" ? "active" : ""
              }`}
              onClick={() => handleDropdownToggle("mobile-projects")}
            >
              🚧 Projects
              <span
                className={`mobile-dropdown-arrow ${
                  activeDropdown === "mobile-projects" ? "rotated" : ""
                }`}
              >
                ▼
              </span>
            </button>
            <div
              className={`mobile-dropdown-menu ${
                activeDropdown === "mobile-projects" ? "open" : ""
              }`}
            >
              {projectsDropdown.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className="mobile-dropdown-link"
                  onClick={closeMobileMenu}
                >
                  <span className="mobile-dropdown-icon">{item.icon}</span>
                  <span>{item.title}</span>
                </Link>
              ))}
            </div>
          </li>
          <li className="mobile-nav-item">
            <Link
              to="/contact"
              className="mobile-nav-link contact"
              onClick={closeMobileMenu}
            >
              📞 Contact
            </Link>
          </li>
        </ul>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={closeMobileMenu}></div>
      )}
    </nav>
  );
};

export default Navbar;
