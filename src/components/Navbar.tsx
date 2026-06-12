import { useEffect, useState } from "react";
import "../styles/Navbar.css";

const Navbar = () => {
  const [activeSection, setActiveSection] =
    useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll(
      "section"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5,
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="logo">Sri Astra</div>

      <div className="nav-links">
        <a
          href="#about"
          className={
            activeSection === "about"
              ? "active"
              : ""
          }
        >
          About
        </a>

        <a
          href="#approach"
          className={
            activeSection === "approach"
              ? "active"
              : ""
          }
        >
          Approach
        </a>

        <a
          href="#contact"
          className={
            activeSection === "contact"
              ? "active"
              : ""
          }
        >
          Contact
        </a>
      </div>
    </nav>
  );
};

export default Navbar;