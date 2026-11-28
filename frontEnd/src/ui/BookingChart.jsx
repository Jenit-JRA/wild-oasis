
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import styled from "styled-components";

const StyledChart = styled.div`
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 1rem;
  padding: 2.4rem;

  h2 {
    font-size: 1.8rem;
    font-weight: 600;
    margin-bottom: 2.4rem;
  }
`;

function BookingChart({ data }) {
    console.log(data)
    return (
        <StyledChart>
            <h2>Monthly Bookings</h2>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart
                    data={data}
                    margin={{
                        top: 10,
                        right: 10,
                        left: 0,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                    />

                    <XAxis
                        dataKey="month"
                        tick={{ fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                    />

                    <YAxis
                        allowDecimals={false}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12 }}
                    />

                    <Tooltip />

                    <Bar
                        dataKey="booking"
                        fill="var(--color-brand-600)"
                        radius={[5, 5, 0, 0]}
                        barSize={35}
                    />
                </BarChart>
            </ResponsiveContainer>
        </StyledChart>
    );
}

export default BookingChart;
