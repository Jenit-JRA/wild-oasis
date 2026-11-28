
import styled from "styled-components";

const StyledRecentBookings = styled.div`
  background: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 1rem;
  padding: 2.4rem;
  overflow-x: auto;

  h2 {
    font-size: 1.8rem;
    margin-bottom: 2rem;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 1.4rem;
  }

  th {
    text-align: left;
    color: var(--color-grey-500);
    font-weight: 500;
    padding: 1.2rem;
    white-space: nowrap;
  }

  td {
    padding: 1.4rem 1.2rem;
    border-top: 1px solid var(--color-grey-100);
    white-space: nowrap;
  }

  .status {
    display: inline-block;
    padding: 0.5rem 1rem;
    border-radius: 100px;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .CONFIRMED {
    background: var(--color-green-100);
    color: var(--color-green-700);
  }

  .CANCELLED {
    background: var(--color-red-100);
    color: var(--color-red-700);
  }

  .PENDING {
    background: var(--color-yellow-100);
    color: var(--color-yellow-700);
  }
`;

function RecentBookings({ bookings = [] }) {
    const recentBookings = bookings.slice(0, 5);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
        });

    const formatCurrency = (amount) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);
    console.log(recentBookings)
    return (
        <StyledRecentBookings>
            <h2>Recent Bookings</h2>

            {recentBookings.length === 0 ? (
                <p>No bookings available.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Guest</th>
                            <th>Cabin</th>
                            <th>Dates</th>
                            <th>Guests</th>
                            <th>Amount</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {recentBookings.map((booking) => (

                            <tr key={booking.user?._id}>
                                <td>{booking.user?.name}</td>
                                <td>{booking.cabin?.name || "N/A"}</td>
                                <td>
                                    {formatDate(booking.startDate)} -{" "}
                                    {formatDate(booking.endDate)}
                                </td>
                                <td>{booking.noOfGuests}</td>
                                <td>{formatCurrency(booking.totalPrice)}</td>
                                <td>
                                    <span className={`status ${booking.status}`}>
                                        {booking.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </StyledRecentBookings>
    );
}

export default RecentBookings;
