
import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { MoreVertical, Pencil, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { formatCurrency } from "../../utils/helpers";
import { useModal } from "../../ui/Modal";
import { deleteCabin } from "../../services/apiCabins";

const TableRow = styled.div`
  display: grid;
  grid-template-columns: 0.6fr 1.8fr 2.2fr 1fr 1fr 0.7fr;
  column-gap: 2.4rem;
  align-items: center;
  padding: 1.4rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

const Img = styled.img`
  display: block;
  width: 6.4rem;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: center;
  border-radius: 4px;
`;

const Cabin = styled.div`
  font-size: 1.6rem;
  font-weight: 600;
  color: var(--color-grey-600);
  font-family: "Sono";
`;

const Price = styled.div`
  font-family: "Sono";
  font-weight: 600;
`;

const Discount = styled.div`
  font-family: "Sono";
  font-weight: 500;
  color: var(--color-green-700);
`;

const MenuContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
`;

const MenuButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.6rem;
  height: 3.6rem;
  border: none;
  border-radius: 50%;
  background: transparent;
  color: var(--color-grey-600);
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: var(--color-grey-100);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

const Dropdown = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 10;

  min-width: 16rem;
  padding: 0.6rem;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: 8px;
  box-shadow: var(--shadow-md);
`;

const MenuItem = styled.button`
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 5px;
  background: transparent;
  color: var(--color-grey-700);
  font-size: 1.4rem;
  text-align: left;
  cursor: pointer;

  &:hover {
    background: var(--color-grey-100);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.delete {
    color: var(--color-red-700);
  }
`;

function CabinRow({ cabin, setCabinToEdit }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  const queryClient = useQueryClient();
  const { open } = useModal();

  const { mutate, isPending } = useMutation({
    mutationFn: deleteCabin,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cabin"],
      });
    },

    onError: (error) => {
      alert(error.message || "Could not delete cabin.");
    },
  });

  // Close the dropdown when clicking outside it
  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  function handleEdit() {
    setIsOpen(false);
    setCabinToEdit(cabin);
    open("cabin-form");
  }

  function handleDelete() {
    setIsOpen(false);

    const confirmed = window.confirm(
      `Are you sure you want to delete "${cabin.name}"?`
    );

    if (confirmed) {
      mutate(cabin._id);
    }
  }

  const { name, maxCapacity, regularPrice, image, discount } = cabin;

  return (
    <TableRow role="row">
      <Img src={image} alt={name} />

      <Cabin>{name}</Cabin>

      <div>Fits up to {maxCapacity} guests</div>

      <Price>{formatCurrency(regularPrice)}</Price>

      <Discount>{discount}</Discount>

      <MenuContainer ref={menuRef}>
        <MenuButton
          type="button"
          aria-label={`Actions for ${name}`}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          disabled={isPending}
        >
          <MoreVertical size={20} />
        </MenuButton>

        {isOpen && (
          <Dropdown>
            <MenuItem type="button" onClick={handleEdit}>
              <Pencil size={16} />
              Edit cabin
            </MenuItem>

            <MenuItem
              type="button"
              className="delete"
              onClick={handleDelete}
              disabled={isPending}
            >
              <Trash2 size={16} />
              Delete cabin
            </MenuItem>
          </Dropdown>
        )}
      </MenuContainer>
    </TableRow>
  );
}

export default CabinRow;
