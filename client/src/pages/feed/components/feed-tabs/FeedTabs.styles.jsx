import styled from "styled-components";

export const TabsWrap = styled.div`
  width: 100%;
`;

export const TabsRow = styled.div`
  display: flex;
  gap: 0;
  overflow-x: auto;
  border-bottom: 1px solid ${({ theme }) => theme.borderStrong};

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const Tab = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;

  padding: 12px 0;
  margin-right: 28px;
  white-space: nowrap;

  font-size: 13.5px;
  font-weight: ${({ active }) => (active ? 600 : 500)};
  letter-spacing: -0.01em;

  color: ${({  theme }) => theme.text };

  /* Sliding bottom indicator */
  position: relative;
  margin-bottom: -1px;

  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    border-radius: 2px 2px 0 0;
    background: ${({ theme }) => theme.text};

    transform: scaleX(${({ active }) => (active ? 1 : 0)});
    transform-origin: center;
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
      opacity 0.2s ease;
    opacity: ${({ active }) => (active ? 1 : 0)};
  }

  transition: color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.text};

    &::after {
      transform: scaleX(1);
      opacity: 0.3;
    }
  }

  /* Don't dim the hover indicator if already active */
  ${({ active }) =>
    active &&
    `
    &:hover::after {
      opacity: 1;
    }
  `}
`;