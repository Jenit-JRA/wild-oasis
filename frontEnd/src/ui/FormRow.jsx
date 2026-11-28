
import styled, { css } from "styled-components";

const StyledFormRow = styled.div`
  display: grid;
  align-items: center;
  min-width: 0;
  width: 100%;

  grid-template-columns: ${(props) =>
    props.orientation === "vertical"
      ? "minmax(0, 1fr)"
      : "minmax(12rem, 24rem) minmax(0, 1fr)"};

  gap: ${(props) =>
    props.orientation === "vertical" ? "0.8rem" : "1.2rem 2.4rem"};

  padding: 1.2rem 0;

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    padding-bottom: 0;
  }

  &:not(:last-child) {
    border-bottom: ${(props) =>
    props.orientation === "vertical"
      ? "none"
      : "1px solid var(--color-grey-100)"};
  }

  & > * {
    min-width: 0;
  }

  input,
  textarea,
  select {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }

  ${(props) =>
    props.orientation !== "vertical" &&
    css`
      &:has(button) {
        display: flex;
        justify-content: flex-end;
        gap: 1.2rem;
      }
    `}
`;

const Label = styled.label`
  font-weight: 500;
`;

const Error = styled.span`
  font-size: 1.3rem;
  color: var(--color-red-700);
`;

function FormRow({ label, error, children, orientation }) {
  return (
    <StyledFormRow orientation={orientation}>
      {label && <Label htmlFor={children?.props?.id}>{label}</Label>}
      {children}
      {error && <Error>{error}</Error>}
    </StyledFormRow>
  );
}

export default FormRow;
