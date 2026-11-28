
import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";


const StyledSidebar = styled.aside`
  background-color: #29412c;
  padding: 3.2rem 2.4rem;
  border-right: 1px solid #405b43;

  grid-column: 1;
  grid-row: 1 / -1;

  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  min-height: 0;
  overflow-y: auto;
  z-index: 1001;

  /* Mobile drawer */
  @media (max-width: 900px) {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;

    width: min(28rem, 85vw);
    height: 100dvh;

    transform: translateX(
      ${({ $isOpen }) => ($isOpen ? "0" : "-100%")}
    );

    transition: transform 0.3s ease;
    box-shadow: ${({ $isOpen }) =>
    $isOpen ? "var(--shadow-lg)" : "none"};

    padding: 2.4rem 2rem;
  }
`;


function Sidebar({ isOpen, onClose }) {
  return (
    <StyledSidebar $isOpen={isOpen} onClick={onClose}>
      <Logo />
      <MainNav />
    </StyledSidebar>
  );
}

export default Sidebar;
