
import { useState } from "react";
import styled from "styled-components";

import CabinTable from "../features/cabins/CabinTable";
import AddCabin from "../features/cabins/AddCabin";
import CabinForm from "../features/cabins/CabinForm";

import Heading from "../ui/Heading";
import Modal from "../ui/Modal";

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  width: 100%;
  min-width: 0;

  @media (max-width: 480px) {
    gap: 1.6rem;
  }
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.6rem;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    gap: 1.2rem;
  }
`;

const TableSection = styled.div`
  width: 100%;
  min-width: 0;
  overflow-x: auto;
`;

function Cabins() {
  const [cabinToEdit, setCabinToEdit] = useState(null);

  return (
    <Modal>
      <PageContainer>
        <PageHeader>
          <Heading as="h1">All cabins</Heading>

          <AddCabin setCabinToEdit={setCabinToEdit} />
        </PageHeader>

        <TableSection>
          <CabinTable
            cabinToEdit={cabinToEdit}
            setCabinToEdit={setCabinToEdit}
          />
        </TableSection>

        <Modal.Window name="cabin-form">
          <CabinForm cabinToEdit={cabinToEdit} />
        </Modal.Window>
      </PageContainer>
    </Modal>
  );
}

export default Cabins;
