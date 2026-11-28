
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import {
  Search,
  CalendarDays,
  Users,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";

import Heading from "../ui/Heading";
import { getAllBookings } from "../services/apiBookings";

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  width: 100%;
`;

const PageHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.2rem;
  flex-wrap: wrap;
`;

const Subtitle = styled.p`
  color: var(--color-grey-500);
  font-size: 1.3rem;
  margin-top: 0.5rem;
`;

const BookingCount = styled.span`
  background: var(--color-grey-100);
  color: var(--color-grey-700);
  padding: 0.7rem 1.2rem;
  border-radius: 100px;
  font-size: 1.2rem;
  font-weight: 600;
`;

const Toolbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1.6rem;
  flex-wrap: wrap;
`;

const SearchBox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-md);
  padding: 0 1.2rem;
  width: 32rem;

  input {
    border: none;
    outline: none;
    background: transparent;
    padding: 1rem 0;
    width: 100%;
    color: var(--color-grey-700);
    font-size: 1.3rem;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const FilterGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  background: var(--color-grey-100);
  padding: 0.4rem;
  border-radius: var(--border-radius-md);
`;

const FilterButton = styled.button`
  border: none;
  border-radius: var(--border-radius-sm);
  padding: 0.8rem 1.2rem;
  background: ${(props) =>
    props.$active ? "var(--color-grey-0)" : "transparent"};
  color: ${(props) =>
    props.$active ? "var(--color-brand-600)" : "var(--color-grey-600)"};
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: ${(props) =>
    props.$active ? "var(--shadow-sm)" : "none"};

  &:hover {
    color: var(--color-brand-600);
  }
`;

const TableContainer = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: var(--border-radius-lg);
  overflow: hidden;

  @media (max-width: 700px) {
    display: none;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;

  th {
    background: var(--color-grey-50);
    color: var(--color-grey-500);
    text-align: left;
    padding: 1.5rem;
    font-size: 1.1rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    font-weight: 600;
    white-space: nowrap;
  }

  td {
    padding: 1.6rem 1.5rem;
    border-top: 1px solid var(--color-grey-100);
    font-size: 1.3rem;
    color: var(--color-grey-700);
  }

  tbody tr:hover {
    background: var(--color-grey-50);
  }
`;

const GuestName = styled.div`
  font-weight: 600;
  color: var(--color-grey-800);
`;

const GuestEmail = styled.div`
  color: var(--color-grey-500);
  font-size: 1.1rem;
  margin-top: 0.4rem;
`;

const StatusBadge = styled.span`
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 100px;
  font-size: 1.1rem;
  font-weight: 600;
  background: ${(props) =>
    props.$status === "CONFIRMED"
      ? "var(--color-green-100)"
      : "var(--color-red-100)"};
  color: ${(props) =>
    props.$status === "CONFIRMED"
      ? "var(--color-green-700)"
      : "var(--color-red-700)"};
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  border: 1px solid var(--color-grey-300);
  background: transparent;
  color: var(--color-grey-700);
  padding: 0.7rem 1rem;
  border-radius: var(--border-radius-sm);
  cursor: pointer;
  font-size: 1.2rem;

  &:hover {
    background: var(--color-grey-100);
  }
`;

const MobileList = styled.div`
  display: none;
  flex-direction: column;
  gap: 1.2rem;

  @media (max-width: 700px) {
    display: flex;
  }
`;

const MobileCard = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-200);
  border-radius: var(--border-radius-md);
  padding: 1.6rem;
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
`;

const CardTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
`;

const CardDetails = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.4rem;
`;

const DetailLabel = styled.span`
  display: block;
  color: var(--color-grey-500);
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
`;

const DetailValue = styled.span`
  color: var(--color-grey-800);
  font-size: 1.3rem;
  font-weight: 500;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--color-grey-200);
  padding-top: 1.2rem;
`;

const EmptyState = styled.div`
  padding: 4rem 2rem;
  text-align: center;
  color: var(--color-grey-500);
  font-size: 1.3rem;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const PaginationInfo = styled.p`
  color: var(--color-grey-500);
  font-size: 1.2rem;
`;

const PaginationButtons = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

const PageButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem 1.1rem;
  border: 1px solid var(--color-grey-300);
  border-radius: var(--border-radius-sm);
  background: var(--color-grey-0);
  color: var(--color-grey-700);
  cursor: pointer;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
`;

const ModalContent = styled.div`
  background: var(--color-grey-0);
  width: 100%;
  max-width: 600px;
  max-height: 85vh;
  overflow-y: auto;
  border-radius: 12px;
  padding: 2.4rem;
  box-shadow: var(--shadow-lg);

  @media (max-width: 480px) {
    padding: 1.6rem;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;

  h2 {
    font-size: 2rem;
    color: var(--color-grey-800);
  }

  p {
    color: var(--color-grey-500);
    margin-top: 0.5rem;
  }
`;

const CloseButton = styled.button`
  border: none;
  background: transparent;
  color: var(--color-grey-500);
  font-size: 2.5rem;
  cursor: pointer;

  &:hover {
    color: var(--color-grey-900);
  }
`;

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const DetailItem = styled.div`
  min-width: 0;
`;

const BookingId = styled.p`
  font-size: 1.1rem;
  color: var(--color-grey-500);
  overflow-wrap: anywhere;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-grey-200);
`;


function formatDate(date) {
  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function Bookings() {
  // 1. UI state
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedBooking, setSelectedBooking] = useState(null);

  const limit = 10;

  // 2. Debounce search
  // Wait 400ms after the user stops typing before calling the API.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // 3. Fetch bookings using React Query
  const {
    data: bookingData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["bookings", page, limit, status, debouncedSearch],

    queryFn: () =>
      getAllBookings({
        page,
        limit,
        status,
        search: debouncedSearch,
      }),
  });
  console.log(bookingData)

  // 4. Read API response
  const bookings = bookingData?.bookings || [];
  const totalBookings = bookingData?.totalBookings || 0;
  const totalPages = bookingData?.totalPages || 0;

  // 5. Search handler
  function handleSearchChange(event) {
    setSearch(event.target.value);
    setPage(1);
  }
  function handleViewBooking(booking) {
    setSelectedBooking(booking);
  }

  // 6. Status filter handler
  function handleStatusChange(newStatus) {
    setStatus(newStatus);
    setPage(1);
  }

  return (
    <PageContainer>
      <PageHeader>
        <div>
          <Heading as="h1">All bookings</Heading>
          <Subtitle>
            Manage and track all guest reservations.
          </Subtitle>
        </div>

        <BookingCount>{totalBookings} bookings</BookingCount>
      </PageHeader>

      {/* Search and status filters */}
      <Toolbar>
        <SearchBox>
          <Search size={18} color="var(--color-grey-500)" />

          <input
            type="search"
            placeholder="Search guest name or email..."
            value={search}
            onChange={handleSearchChange}
          />
        </SearchBox>

        <FilterGroup>
          {["ALL", "CONFIRMED", "CANCELLED"].map((item) => (
            <FilterButton
              key={item}
              $active={status === item}
              onClick={() => handleStatusChange(item)}
            >
              {item === "ALL"
                ? "All"
                : item.charAt(0) + item.slice(1).toLowerCase()}
            </FilterButton>
          ))}
        </FilterGroup>
      </Toolbar>

      {/* Loading and error states */}
      {isLoading && (
        <EmptyState>Loading bookings...</EmptyState>
      )}

      {isError && (
        <EmptyState>
          {error.message || "Something went wrong while loading bookings."}
        </EmptyState>
      )}

      {!isLoading && !isError && (
        <>
          {/* Desktop table */}
          <TableContainer>
            <Table>
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Cabin</th>
                  <th>Check-in / Check-out</th>
                  <th>Guests</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>
                      <GuestName>
                        {booking.user?.name || "Unknown guest"}
                      </GuestName>
                      <GuestEmail>
                        {booking.user?.email || "No email"}
                      </GuestEmail>
                    </td>

                    <td>{booking.cabin?.name || "Cabin unavailable"}</td>

                    <td>
                      {formatDate(booking.startDate)}
                      <br />
                      <span>to {formatDate(booking.endDate)}</span>
                    </td>

                    <td>{booking.noOfGuests}</td>

                    <td>
                      ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <StatusBadge $status={booking.status}>
                        {booking.status}
                      </StatusBadge>
                    </td>

                    <td>
                      <ActionButton type="button"
                        onClick={() => handleViewBooking(booking)}>
                        <Eye size={15} />
                        View
                      </ActionButton>
                    </td>
                  </tr>
                ))}

                {bookings.length === 0 && (
                  <tr>
                    <td colSpan="7">
                      <EmptyState>No bookings found.</EmptyState>
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </TableContainer>

          {/* Mobile cards */}
          <MobileList>
            {bookings.map((booking) => (
              <MobileCard key={booking._id}>
                <CardTop>
                  <div>
                    <GuestName>
                      {booking.user?.name || "Unknown guest"}
                    </GuestName>
                    <GuestEmail>
                      {booking.user?.email || "No email"}
                    </GuestEmail>
                  </div>

                  <StatusBadge $status={booking.status}>
                    {booking.status}
                  </StatusBadge>
                </CardTop>

                <CardDetails>
                  <div>
                    <DetailLabel>Cabin</DetailLabel>
                    <DetailValue>
                      {booking.cabin?.name || "Unavailable"}
                    </DetailValue>
                  </div>

                  <div>
                    <DetailLabel>Amount</DetailLabel>
                    <DetailValue>
                      ₹{Number(booking.totalPrice).toLocaleString("en-IN")}
                    </DetailValue>
                  </div>

                  <div>
                    <DetailLabel>
                      <CalendarDays size={13} /> Check-in / Check-out
                    </DetailLabel>
                    <DetailValue>
                      {formatDate(booking.startDate)} –{" "}
                      {formatDate(booking.endDate)}
                    </DetailValue>
                  </div>

                  <div>
                    <DetailLabel>
                      <Users size={13} /> Guests
                    </DetailLabel>
                    <DetailValue>{booking.noOfGuests}</DetailValue>
                  </div>
                </CardDetails>

                <CardFooter>
                  <ActionButton type="button" onClick={() => handleViewBooking(booking)}>
                    <Eye size={15} />
                    View details
                  </ActionButton>
                </CardFooter>
              </MobileCard>
            ))}

            {bookings.length === 0 && (
              <EmptyState>No bookings found.</EmptyState>
            )}
          </MobileList>

          {/* Server-side pagination */}
          <Pagination>
            <PaginationInfo>
              Showing{" "}
              {totalBookings === 0 ? 0 : (page - 1) * limit + 1}
              {"–"}
              {Math.min(page * limit, totalBookings)}
              {" "}of {totalBookings} bookings
            </PaginationInfo>

            <PaginationButtons>
              <PageButton
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((current) => current - 1)}
              >
                <ChevronLeft size={16} />
                Previous
              </PageButton>

              <span>
                {page} / {totalPages || 1}
              </span>

              <PageButton
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
                <ChevronRight size={16} />
              </PageButton>
            </PaginationButtons>
          </Pagination>
        </>
      )}

      {selectedBooking && (
        <ModalOverlay onClick={() => setSelectedBooking(null)}>
          <ModalContent
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <ModalHeader>
              <div>
                <h2 id="booking-modal-title">Booking details</h2>
                <p>Complete reservation information</p>
              </div>

              <CloseButton
                type="button"
                aria-label="Close booking details"
                onClick={() => setSelectedBooking(null)}
              >
                ×
              </CloseButton>
            </ModalHeader>

            <StatusBadge $status={selectedBooking.status}>
              {selectedBooking.status}
            </StatusBadge>

            <DetailGrid>
              <DetailItem>
                <DetailLabel>Guest name</DetailLabel>
                <DetailValue>
                  {selectedBooking.user?.name || "Unknown guest"}
                </DetailValue>
              </DetailItem>

              <DetailItem>
                <DetailLabel>Email address</DetailLabel>
                <DetailValue>
                  {selectedBooking.user?.email || "No email"}
                </DetailValue>
              </DetailItem>

              <DetailItem>
                <DetailLabel>Cabin</DetailLabel>
                <DetailValue>
                  {selectedBooking.cabin?.name || "Unavailable"}
                </DetailValue>
              </DetailItem>

              <DetailItem>
                <DetailLabel>Number of guests</DetailLabel>
                <DetailValue>
                  {selectedBooking.noOfGuests}
                </DetailValue>
              </DetailItem>

              <DetailItem>
                <DetailLabel>Check-in date</DetailLabel>
                <DetailValue>
                  {formatDate(selectedBooking.startDate)}
                </DetailValue>
              </DetailItem>

              <DetailItem>
                <DetailLabel>Check-out date</DetailLabel>
                <DetailValue>
                  {formatDate(selectedBooking.endDate)}
                </DetailValue>
              </DetailItem>

              <DetailItem>
                <DetailLabel>Cabin price per night</DetailLabel>
                <DetailValue>
                  ₹{Number(
                    selectedBooking.cabin?.regularPrice || 0
                  ).toLocaleString("en-IN")}
                </DetailValue>
              </DetailItem>

              <DetailItem>
                <DetailLabel>Total booking amount</DetailLabel>
                <DetailValue>
                  ₹{Number(
                    selectedBooking.totalPrice
                  ).toLocaleString("en-IN")}
                </DetailValue>
              </DetailItem>
            </DetailGrid>

            <BookingId>
              Booking ID: {selectedBooking._id}
            </BookingId>
          </ModalContent>
        </ModalOverlay>
      )}

    </PageContainer>
  );
}

export default Bookings;
