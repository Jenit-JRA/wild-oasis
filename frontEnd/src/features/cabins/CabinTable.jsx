
import styled from "styled-components";
import { useQuery } from "@tanstack/react-query";

import { getCabins } from "../../services/apiCabins";
import Spinner from "../../ui/Spinner";
import CabinRow from "./CabinRow";

const TableWrapper = styled.div`
  width: 100%;
  overflow-x: auto;
  overflow-y: visible;
  border-radius: 7px;

  @media (max-width: 480px) {
    -webkit-overflow-scrolling: touch;
  }
`;

const Table = styled.div`
  border: 1px solid var(--color-grey-200);
  background-color: var(--color-grey-0);
  border-radius: 7px;
  font-size: 1.4rem;

  min-width: 75rem;
  overflow: visible;
`;

const TableHeader = styled.header`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 0.7fr;
  column-gap: 2.4rem;
  align-items: center;

  background-color: var(--color-grey-50);
  border-bottom: 1px solid var(--color-grey-100);
  text-transform: uppercase;
  letter-spacing: 0.4px;
  font-weight: 600;
  color: var(--color-grey-600);
  padding: 1.6rem 2.4rem;
`;

function CabinTable({ setCabinToEdit }) {
  const { isLoading, data: cabins, error } = useQuery({
    queryKey: ["cabin"],
    queryFn: getCabins,
  });

  if (isLoading) return <Spinner />;

  if (error) {
    return <p>Could not load cabins. Please try again.</p>;
  }

  if (!cabins?.length) {
    return <p>No cabins found. Add your first cabin!</p>;
  }

  return (
    <TableWrapper>
      <Table>
        <TableHeader role="row">
          <div>Image</div>
          <div>Cabin</div>
          <div>Capacity</div>
          <div>Price</div>
          <div>Discount</div>
          <div>Actions</div>
        </TableHeader>

        {cabins.map((cabin) => (
          <CabinRow
            cabin={cabin}
            key={cabin._id}
            setCabinToEdit={setCabinToEdit}
          />
        ))}
      </Table>
    </TableWrapper>
  );
}

export default CabinTable;
