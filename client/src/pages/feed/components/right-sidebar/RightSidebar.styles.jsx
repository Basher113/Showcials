import styled from "styled-components";

export const Aside = styled.aside`
  display: none;

  @media (min-width: 1024px) {
    display: flex;
    flex-direction: column;
    gap: 20px;

    position: sticky;
    top: 100px;
    height: fit-content;
  }

  
`;

export const Widget = styled.section`
  background: ${({ theme }) => theme.surface};
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  padding: 20px;

 
`;

export const WidgetTitle = styled.h3`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.textSub};
  margin: 0 0 16px 0;

  display: flex;
  align-items: center;
  gap: 7px;

  svg {
    width: 15px;
    height: 15px;
    flex-shrink: 0;
  }
`;

export const TrendingList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const TrendingItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 9px 0;
  cursor: pointer;
  border-bottom: 1px solid ${({ theme }) => theme.border};
  transition: opacity 0.18s ease;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  &:hover {
    opacity: 0.6;
  }
`;

export const TrendingRank = styled.span`
  font-size: 20px;
  line-height: 1;
  color: transparent;
  width: 20px;
  flex-shrink: 0;
  -webkit-text-stroke: 1.5px ${({ theme }) => theme.borderStrong};
`;

export const Poster = styled.div`
  width: 42px;
  height: 42px;
  border-radius: 7px;
  overflow: hidden;
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.border};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

export const TrendMeta = styled.div`
  flex: 1;
  min-width: 0;

  p {
    margin: 0 0 2px 0;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: -0.01em;
    color: ${({ theme }) => theme.text};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.18s ease;
  }

  small {
    font-size: 11.5px;
    color: ${({ theme }) => theme.textSub};
  }
`;


export const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 12px;
  padding: 0 2px;

  font-size: 11px;
  font-weight: 500;
  color: ${({ theme }) => theme.textMuted};

  a {
    text-decoration: none;
    color: inherit;
    transition: color 0.18s ease;

    &:hover {
      color: ${({ theme }) => theme.textSub};
    }
  }

  span {
    width: 100%;
    margin-top: 2px;
  }
`;