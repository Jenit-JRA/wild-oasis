
import styled from "styled-components";
import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";

const StyledHeader = styled.header`
  grid-column: 2;
  grid-row: 1;

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 4.8rem;
  background-color: var(--color-grey-0);
  border-bottom: 1px solid var(--color-grey-100);

  @media (max-width: 900px) {
    grid-column: 1;
    padding: 0 2.4rem;
  }

  @media (max-width: 480px) {
    padding: 0 1.6rem;
  }
`;

const HeaderTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;

const Brand = styled.span`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--color-grey-700);
`;

const PageName = styled.span`
  font-size: 1.2rem;
  color: var(--color-grey-500);

  @media (max-width: 480px) {
    display: none;
  }
`;

const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;

  background: none;
  border: none;
  padding: 0.8rem;
  border-radius: var(--border-radius-sm);
  cursor: pointer;
  color: var(--color-grey-700);

  &:hover {
    background-color: var(--color-grey-100);
  }

  @media (max-width: 900px) {
    display: flex;
  }
`;

function Header({ onMenuClick }) {
  const location = useLocation();

  const pageNames = {
    "/dashboard": "Dashboard",
    "/bookings": "Bookings",
    "/cabins": "Cabins",
    "/users": "Users",
    "/settings": "Settings",
    "/account": "My account",
  };

  const currentPage = pageNames[location.pathname] || "Management";

  return (
    <StyledHeader>
      <MenuButton
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
      >
        <Menu size={24} />
      </MenuButton>

      <HeaderTitle>
        <Brand>The Wild Oasis</Brand>
        <PageName>{currentPage}</PageName>
      </HeaderTitle>
    </StyledHeader>
  );
}

export default Header;
