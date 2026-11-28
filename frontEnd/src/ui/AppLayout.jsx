
import { useState } from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";

import Sidebar from "./Sidebar";
import Header from "./Header";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 26rem minmax(0, 1fr);
  grid-template-rows: 6.4rem minmax(0, 1fr);

  height: 100dvh;
  overflow: hidden;

  @media (max-width: 900px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: 6.4rem minmax(0, 1fr);
  }
`;

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 3.2rem 4.8rem 4.8rem;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;

  @media (max-width: 900px) {
    padding: 2.4rem 2.4rem 3.2rem;
  }

  @media (max-width: 480px) {
    padding: 2rem 1.6rem 2.4rem;
  }
`;

const MobileOverlay = styled.div`
  display: none;

  @media (max-width: 900px) {
    display: ${({ $isOpen }) => ($isOpen ? "block" : "none")};
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1000;
  }
`;

function AppLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <StyledAppLayout>
      <Header onMenuClick={() => setIsSidebarOpen(true)} />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      <MobileOverlay
        $isOpen={isSidebarOpen}
        onClick={closeSidebar}
      />

      <Main>
        <Outlet />
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;
