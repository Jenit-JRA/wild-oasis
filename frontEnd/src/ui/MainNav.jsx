
import { NavLink, useNavigate } from "react-router-dom";
import styled from "styled-components";

import {
  HiOutlineCalendarDays,
  // HiOutlineCog6Tooth,
  HiOutlineHome,
  HiOutlineHomeModern,
  // HiOutlineUsers,
  HiArrowRightOnRectangle,
} from "react-icons/hi2";

import { useAuth } from "../context/AuthContext";

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;

  list-style: none;
  padding: 0;
  margin: 0;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 1.4rem;

  width: 100%;
  color: #e4e9e1;
  font-size: 1.5rem;
  font-weight: 500;

  padding: 1.3rem 1.6rem;
  border-radius: 8px;

  text-decoration: none;
  transition: all 0.2s ease;

  /* Icons */
  & svg {
    width: 2.2rem;
    height: 2.2rem;
    flex-shrink: 0;
    color: #bdcbbb;
    transition: color 0.2s ease;
  }

  /* Hover */
  &:hover {
    background-color: #354d38;
    color: #ffffff;
  }

  &:hover svg {
    color: #ffffff;
  }

  /* Active page */
  &.active {
    background-color: #405b43;
    color: #ffffff;
    font-weight: 600;
    box-shadow: inset 3px 0 0 #c5a34b;
  }

  &.active svg {
    color: #e4c77c;
  }

  /* Keyboard accessibility */
  &:focus-visible {
    outline: 2px solid #e4c77c;
    outline-offset: 3px;
  }
`;

function MainNav() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav aria-label="Main navigation">
      <NavList>
        <li>
          <StyledNavLink to="/dashboard">
            <HiOutlineHome />
            <span>Home</span>
          </StyledNavLink>
        </li>

        <li>
          <StyledNavLink to="/bookings">
            <HiOutlineCalendarDays />
            <span>Bookings</span>
          </StyledNavLink>
        </li>

        <li>
          <StyledNavLink to="/cabins">
            <HiOutlineHomeModern />
            <span>Cabins</span>
          </StyledNavLink>
        </li>

        {/* <li>
          <StyledNavLink to="/users">
            <HiOutlineUsers />
            <span>Users</span>
          </StyledNavLink>
        </li>

        <li>
          <StyledNavLink to="/settings">
            <HiOutlineCog6Tooth />
            <span>Settings</span>
          </StyledNavLink>
        </li> */}

        <li>
          <StyledNavLink
            to="/login"
            onClick={handleLogout}
            className=""
          >
            <HiArrowRightOnRectangle />
            <span>Logout</span>
          </StyledNavLink>
        </li>
      </NavList>
    </nav>
  );
}

export default MainNav;
