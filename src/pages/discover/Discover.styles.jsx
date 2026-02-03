import styled from "styled-components";
export const Wrapper = styled.div`
  padding: 2rem;
`;

export const SearchContainer = styled.div`
  width: 100%;
  

  &  input {
    padding: 1.5rem 1rem 1.5rem 8px;
    font-size: 1.2rem;
    &::placeholder {
    
      font-size: 1.2rem;
    }

    
  }

  
`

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
    background: var(--surface-2-dark);
    border-radius: 999px;
  }
`;

export const Chip = styled.button`
  height: 40px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-weight: ${(p) => (p.$active ? 800 : 600)};
  font-size: 13px;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;

  background: ${(p) => (p.$active ? "var(--primary)" : "var(--surface-2-dark)")};
  color: ${(p) => (p.$active ? "white" : "#ab9db9")};

  &:hover {
    background: ${(p) => (p.$active ? "var(--primary)" : "#40364d")};
    color: var(--text-dark);
  }
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
  

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

export const Main = styled.div`
  flex: 1;
`;

export const Sidebar = styled.aside`
  width: 320px;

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
    font-size: 22px;
    font-weight: 800;
    color: var(--text-dark);
    margin: 0;
  }

  a {
    font-size: 13px;
    font-weight: 800;
    color: var(--primary);
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

export const ShowsGrid = styled.div`
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
`;

export const ShowCard = styled.div`
  position: relative;
  aspect-ratio: 3 / 4;
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  background-image: linear-gradient(
      0deg,
      rgba(0, 0, 0, 0.9) 0%,
      rgba(0, 0, 0, 0) 55%
    ),
    url(${(p) => p.$img});
  background-size: cover;
  background-position: center;

  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const Badge = styled.div`
  position: absolute;
  top: 14px;
  right: 14px;
  background: rgba(127, 19, 236, 0.9);
  color: var(--text-dark);
  font-size: 11px;
  font-weight: 900;
  padding: 6px 10px;
  border-radius: 8px;

  display: inline-flex;
  gap: 6px;
  align-items: center;
`;

export const CardBody = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 18px;
`;

export const Title = styled.p`
  font-size: 20px;
  font-weight: 900;
  color: var(--text-dark);
  margin: 0 0 10px 0;
  line-height: 1.1;
`;

export const Meta = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-muted-dark);


`;

export const Dot = styled.div`
  width: 4px;
  height: 4px;
  background: var(--text-muted-dark);
  border-radius: 999px;
`;

export const SidebarTitle = styled.h2`
  font-size: 20px;
  font-weight: 900;
  color: var(--text-dark);
  margin: 18px 0 12px;
`;

export const PeopleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const PersonRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  cursor: pointer;

  padding: 14px;
  border-radius: 14px;
  border: 1px solid var(--surface-2-dark);
  background: rgba(48, 40, 57, 0.4);

  transition: background 0.2s ease;

  &:hover {
    background: rgba(48, 40, 57, 0.6);
  }
`;

export const PersonLeft = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  min-width: 0;
`;

export const Avatar = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 999px;
  flex: 0 0 auto;

  background-image: url(${(p) => p.$img});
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
  font-weight: 900;
  color: var(--text-dark);
  margin: 0;
`;

export const PersonWatching = styled.p`
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  color: var(--text-muted-dark);
  margin: 4px 0 0;
`;

