
import styled from "styled-components";

const StyledStatCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.6rem;

  padding: 2rem;
  min-width: 0;

  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: 1rem;
  box-shadow: var(--shadow-sm);

  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  h3 {
    font-size: 1.4rem;
    font-weight: 500;
    color: var(--color-grey-500);
  }

  .icon-container {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    width: 4rem;
    height: 4rem;
    border-radius: 50%;
    background-color: var(--color-green-100);
    color: var(--color-green-700);
  }

  .icon-container svg {
    width: 2rem;
    height: 2rem;
  }

  .value {
    font-size: clamp(2rem, 3vw, 2.8rem);
    font-weight: 600;
    color: var(--color-grey-800);
    overflow-wrap: anywhere;
  }

  @media (max-width: 480px) {
    padding: 1.6rem;
    gap: 1.2rem;
  }
`;

const StatCard = ({ title, value, icon }) => {
    const Icon = icon;

    const formattedValue =
        title === "Total Revenue"
            ? new Intl.NumberFormat("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 0,
            }).format(value ?? 0)
            : new Intl.NumberFormat("en-IN").format(value ?? 0);

    return (
        <StyledStatCard>
            <div className="card-header">
                <h3>{title}</h3>

                <div className="icon-container">
                    <Icon />
                </div>
            </div>

            <p className="value">{formattedValue}</p>
        </StyledStatCard>
    );
};

export default StatCard;
