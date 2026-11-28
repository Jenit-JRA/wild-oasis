
import {
  cloneElement,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import styled from "styled-components";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  height: 100dvh;
  background-color: var(--backdrop-color);
  backdrop-filter: blur(4px);
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 2rem;

  @media (max-width: 480px) {
    padding: 1rem;
    align-items: center;
  }
`;

const StyledModal = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;

  width: min(70rem, 100%);
  max-height: 90vh;
  max-height: 90dvh;

  background-color: var(--color-grey-0);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-lg);

  overflow: hidden;

  @media (max-width: 480px) {
    width: 100%;
    max-height: 94vh;
    max-height: 94dvh;
    border-radius: 1rem;
  }
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;

  flex-shrink: 0;
  padding: 1.2rem 1.6rem;
  border-bottom: 1px solid var(--color-grey-100);
`;

const ModalBody = styled.div`
  padding: 2.4rem 3.2rem 3.2rem;

  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  min-height: 0;

  @media (max-width: 480px) {
    padding: 1.8rem 1.6rem 2.4rem;
  }
`;

const Button = styled.button`
  background: none;
  border: none;
  padding: 0.5rem;
  border-radius: var(--border-radius-sm);
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: var(--color-grey-100);
  }

  & svg {
    width: 2.2rem;
    height: 2.2rem;
    color: var(--color-grey-500);
  }
`;

const ModalContext = createContext();

function Modal({ children }) {
  const [openName, setOpenName] = useState("");

  const close = () => setOpenName("");
  const open = setOpenName;

  return (
    <ModalContext.Provider value={{ openName, close, open }}>
      {children}
    </ModalContext.Provider>
  );
}

function Toggle({ opens, children }) {
  const { open } = useContext(ModalContext);

  return cloneElement(children, {
    onClick: (e) => {
      children.props.onClick?.(e);
      open(opens);
    },
  });
}

function Window({ name, children }) {
  const { openName, close } = useContext(ModalContext);

  useEffect(() => {
    if (name !== openName) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleEscape(e) {
      if (e.key === "Escape") close();
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [name, openName, close]);

  if (name !== openName) return null;

  return (
    <Overlay onClick={close}>
      <StyledModal
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <ModalHeader>
          <Button
            type="button"
            onClick={close}
            aria-label="Close modal"
          >
            ✕
          </Button>
        </ModalHeader>

        <ModalBody>{children}</ModalBody>
      </StyledModal>
    </Overlay>
  );
}

Modal.Toggle = Toggle;
Modal.Window = Window;

export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModal must be used within a <Modal>");
  }

  return context;
}

export default Modal;
