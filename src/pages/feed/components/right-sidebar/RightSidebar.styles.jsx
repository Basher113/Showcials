import styled from "styled-components";

export const Aside = styled.aside`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    flex-direction: column;
    gap: 24px;

    position: sticky;
    top: 100px;
    height: fit-content;
  }
`;

export const Widget = styled.section`
  background: var(--surface-dark);
  border-radius: 18px;
  border: 1px solid var(--border-dark);
  padding: 24px;
`;

export const WidgetTitle = styled.h3`
  font-size: 18px;
  font-weight: 900;
  margin: 0 0 18px 0;
  color: var(--text-dark);
  display: flex;
  align-items: center;
  gap: 10px;

  span {
    color: var(--primary);
  }
`;

export const TrendingList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const TrendingItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  color: var(--text-dark);

  &:hover p {
    color: var(--primary);
  }
`;

export const Poster = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--surface-2);
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.25s ease;
  }

  ${TrendingItem}:hover & img {
    transform: scale(1.1);
  }
`;

export const TrendMeta = styled.div`
  p {
    margin: 0;
    font-weight: 800;
    font-size: 14px;
    line-height: 1.2;
    transition: color 0.2s ease;
  }

  small {
    color: var(--text-muted);
    font-weight: 600;
  }
`;

export const LinkButton = styled.button`
  width: 100%;
  margin-top: 18px;
  height: 40px;
  border-radius: 12px;

  border: none;
  cursor: pointer;
  background: transparent;
  font-weight: 900;
  color: var(--primary);

  &:hover {
    background: rgba(127, 19, 236, 0.12);
  }
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  padding: 0 8px;

  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--text-muted);

  a {
    text-decoration: none;
    color: inherit;

    &:hover {
      color: var(--primary);
    }
  }
`;
