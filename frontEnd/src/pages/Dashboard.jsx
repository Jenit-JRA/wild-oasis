
import Heading from "../ui/Heading";
import Row from "../ui/Row";
import styled from "styled-components";
import { useQuery } from "@tanstack/react-query";
import { getDashboard } from "../services/apiDashboard";
import StatCard from "../ui/StatCard";
import BookingChart from "../ui/BookingChart";
import {
  CalendarCheck,
  House,
  CircleCheck,
  Wallet,
} from "lucide-react";
import RecentBookings from "../ui/RecentBookins";

const DashboardLayout = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.4rem;
  width: 100%;
  min-width: 0;

  @media (min-width: 768px) {
    gap: 3.2rem;
  }
`;

const WelcomeMessage = styled.p`
  font-size: 1.5rem;
  color: var(--color-grey-500);
  line-height: 1.6;
`;

const StatGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.6rem;
  width: 100%;
  min-width: 0;

  @media (min-width: 550px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1200px) {
    gap: 2rem;
  }
`;

const StateMessage = styled.p`
  padding: 2rem;
  color: var(--color-grey-600);
  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-md);
`;

function Dashboard() {
  const {
    isLoading,
    isError,
    data: statistics,
    error,
  } = useQuery({
    queryKey: ["statistics"],
    queryFn: getDashboard,
  });

  if (isLoading) {
    return <StateMessage>Loading dashboard...</StateMessage>;
  }

  if (isError) {
    return (
      <StateMessage>
        Could not load dashboard: {error.message}
      </StateMessage>
    );
  }

  const monthlyData = (statistics?.bookingOverview || []).map((booking) => ({
    booking: booking.bookings,
    month: new Date(
      booking._id.year,
      booking._id.month - 1
    ).toLocaleString("en-US", {
      month: "short",
    }),
  }));

  return (
    <DashboardLayout>
      <Row type="horizontal">
        <Heading as="h1">Dashboard</Heading>
      </Row>

      <WelcomeMessage>
        Welcome back! Here is an overview of your booking activity.
      </WelcomeMessage>

      <StatGrid>
        <StatCard
          title="Total Bookings"
          value={statistics?.stats?.totalBookings ?? 0}
          icon={CalendarCheck}
        />

        <StatCard
          title="Confirmed Bookings"
          value={statistics?.stats?.confirmedBookings ?? 0}
          icon={CircleCheck}
        />

        <StatCard
          title="Total Cabins"
          value={statistics?.stats?.totalCabins ?? 0}
          icon={House}
        />

        <StatCard
          title="Total Revenue"
          value={statistics?.stats?.totalRevenue ?? 0}
          icon={Wallet}
        />
      </StatGrid>

      <BookingChart data={monthlyData} />

      <RecentBookings bookings={statistics?.recentBookings || []} />
    </DashboardLayout>
  );
}

export default Dashboard;
