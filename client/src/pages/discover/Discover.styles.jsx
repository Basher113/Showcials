import styled from "styled-components";

export const Wrapper = styled.div`
  padding: 2rem;
`;

export const SearchContainer = styled.div`
  width: 100%;

  & input {
    padding: 1.5rem 1rem 1.5rem 8px;
    font-size: 1.2rem;

    &::placeholder {
      font-size: 1.2rem;
      color: ${({ theme }) => theme.textSub};
    }
  }
`;

export const ChipsRow = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px 0;
  overflow-x: auto;
  scrollbar-width: thin;

  &::-webkit-scrollbar {
    height: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.surface2};
    border-radius: 999px;
  }
`;

export const Chip = styled.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 100px;
  border: 1px solid ${({ $active, theme }) => ($active ? "transparent" : theme.borderStrong)};
  font-family: inherit;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  font-size: 13px;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.18s ease;

  background: ${({ $active, theme }) => ($active ? theme.text : theme.surface)};
  color: ${({ $active, theme }) => ($active ? theme.bg : theme.textSub)};

  &:hover {
    background: ${({ $active, theme }) => ($active ? theme.text : theme.surface2)};
    color: ${({ $active, theme }) => ($active ? theme.bg : theme.text)};
    border-color: ${({ $active, theme }) => ($active ? "transparent" : theme.borderHover)};
  }
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 32px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

export const Main = styled.div`
  flex: 1;
  min-width: 0;
`;

export const Sidebar = styled.aside`
  width: 300px;

  @media (max-width: 1024px) {
    width: 100%;
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0 12px;

  h2 {
    font-family: "DM Serif Display", Georgia, serif;
    font-size: 20px;
    font-weight: 400;
    color: ${({ theme }) => theme.text};
    margin: 0;
    letter-spacing: -0.02em;
  }

  a {
    font-size: 12.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.textSub};
    text-decoration: none;
    transition: color 0.18s ease;

    &:hover {
      color: ${({ theme }) => theme.text};
    }
  }
`;

export const ShowsGrid = styled.div`
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
`;

export const ShowCard = styled.div`
  position: relative;
  aspect-ratio: 3 / 4;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid ${({ theme }) => theme.borderStrong};

  background-image: linear-gradient(
      0deg,
      rgba(0, 0, 0, 0.9) 0%,
      rgba(0, 0, 0, 0) 55%
    ),
    url(${({ $img }) => $img});
  background-size: cover;
  background-position: center;

  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${({ theme }) => theme.borderHover};
    box-shadow: ${({ theme }) => theme.cardShadow};
  }
`;

export const Badge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;

  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  font-size: 11px;
  font-weight: 700;
  padding: 4px 9px;
  border-radius: 6px;

  display: inline-flex;
  gap: 5px;
  align-items: center;
`;

export const CardBody = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 16px;
`;

export const Title = styled.p`
  font-family: "DM Serif Display", Georgia, serif;
  font-size: 18px;
  font-weight: 400;
  color: #ffffff;
  margin: 0 0 8px 0;
  line-height: 1.15;
  letter-spacing: -0.02em;
`;

export const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.55);
`;

export const Dot = styled.div`
  width: 3px;
  height: 3px;
  background: rgba(255, 255, 255, 0.35);
  border-radius: 999px;
`;

export const SidebarTitle = styled.h2`
  font-family: "DM Serif Display", Georgia, serif;
  font-size: 18px;
  font-weight: 400;
  color: ${({ theme }) => theme.text};
  margin: 18px 0 12px;
  letter-spacing: -0.02em;
`;

export const PeopleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const PersonRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  cursor: pointer;

  padding: 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  background: ${({ theme }) => theme.surface};

  transition: background 0.18s ease, border-color 0.18s ease;

  &:hover {
    background: ${({ theme }) => theme.surface2};
    border-color: ${({ theme }) => theme.borderHover};
  }
`;

export const PersonLeft = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  min-width: 0;
`;

export const Avatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 999px;
  flex: 0 0 auto;
  border: 1px solid ${({ theme }) => theme.borderStrong};

  background-image: url(${({ $img }) => $img});
  background-size: cover;
  background-position: center;
`;

export const PersonInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const PersonName = styled.p`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text};
  margin: 0;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const PersonWatching = styled.p`
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: ${({ theme }) => theme.textSub};
  margin: 3px 0 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;