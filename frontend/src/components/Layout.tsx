import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-content">
          <NavLink to="/" className="navbar-brand">
            📚 Student Manager
          </NavLink>
          <div className="navbar-links">
            <NavLink
              to="/students"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Students
            </NavLink>
            <NavLink
              to="/classrooms"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Classrooms
            </NavLink>
            <NavLink
              to="/enrollments"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Enrollments
            </NavLink>
          </div>
        </div>
      </nav>
      <main className="main-content">{children}</main>
    </>
  );
}

export default Layout;