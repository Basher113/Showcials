import styled from "styled-components";

export const Wrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 40px 16px;
`;

export const Container = styled.div`
  max-width: 1000px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

export const PageHeader = styled.div`
  text-align: center;
`;

export const PageTitle = styled.h1`
  font-size: 36px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text};
  margin-bottom: 8px;
`;

export const PageSubtitle = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.textSub};
`;

export const SearchWrap = styled.div`
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
  position: relative;
  z-index: 50;
`;

export const SearchResults = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 8px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 12px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  overflow: hidden;
`;

export const SearchResultsHeader = styled.div`
  padding: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;

export const SearchResultsTitle = styled.p`
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.textMuted};
`;

export const SearchResultsList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const SearchResultItem = styled.button`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px;
  background: transparent;
  border: none;
  border-top: 1px solid ${({ theme }) => theme.border};
  cursor: ${({ $disabled }) => ($disabled ? "default" : "pointer")};
  transition: background 0.15s;
  opacity: ${({ $disabled }) => ($disabled ? 0.7 : 1)};

  &:first-child {
    border-top: none;
  }

  &:hover {
    background: ${({ theme, $disabled }) => ($disabled ? "transparent" : theme.surface2)};
  }
`;

export const SearchResultPoster = styled.div`
  width: 40px;
  height: 56px;
  border-radius: 4px;
  background-size: cover;
  background-position: center;
  background-color: ${({ theme }) => theme.surface2};
`;

export const SearchResultInfo = styled.div`
  text-align: left;
`;

export const SearchResultTitle = styled.p`
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  transition: color 0.15s;

  ${SearchResultItem}:hover & {
    color: ${({ theme }) => theme.text};
  }
`;

export const SearchResultMeta = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.textMuted};
`;

export const SearchResultsFooter = styled.div`
  padding: 12px;
  background: ${({ theme }) => theme.surface2};
  text-align: center;
`;

export const ViewAllButton = styled.button`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  background: transparent;
  border: none;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;

  @media (min-width: 1024px) {
    grid-template-columns: 5fr 7fr;
  }

  gap: 32px;
  align-items: start;
  position: relative;
`;

export const PosterColumn = styled.div`
  @media (min-width: 1024px) {
    position: sticky;
    top: 80px;
  }
`;

export const PosterPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  aspect-ratio: 2/3;
  border: 4px dashed ${({ theme }) => theme.borderStrong};
  border-radius: 16px;
  background: ${({ theme }) => theme.surface};
`;

export const PosterPlaceholderContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 32px;
  text-align: center;
`;

export const PosterPlaceholderIcon = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background: ${({ theme }) => theme.surface2};
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  color: ${({ theme }) => theme.textMuted};
`;

export const PosterPlaceholderTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export const PosterPlaceholderText = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.textSub};
  max-width: 200px;
`;

export const PosterCard = styled.div`
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.borderStrong};
  background: ${({ theme }) => theme.surface};
  box-shadow: ${({ theme }) => theme.cardShadow};
`;

export const Poster = styled.div`
  aspect-ratio: 2/3;
  background-size: cover;
  background-position: center;
  background-image: url(${({ $img }) => $img});
  background-color: ${({ theme }) => theme.surface2};
  position: relative;
`;

export const PosterOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.9) 0%,
    rgba(0, 0, 0, 0.3) 50%,
    transparent 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 20px;
`;

export const PosterBadge = styled.span`
  display: inline-block;
  padding: 4px 10px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 6px;
  margin-bottom: 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.7);
  width: fit-content;
`;

export const PosterTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  margin-bottom: 4px;
`;

export const PosterSub = styled.p`
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
`;

export const FormColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const FormSection = styled.div`
  background: ${({ theme }) => theme.surface};
  padding: 24px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.borderStrong};

  ${({ $disabled }) =>
    $disabled &&
    `
    pointer-events: none;
    opacity: 0.4;
    filter: grayscale(0.5);
  `}
`;

export const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin-bottom: 16px;
`;

export const StatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
`;

export const StatusBtn = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  border-radius: 8px;
  border: 2px solid
    ${({ $active, theme }) => ($active ? theme.text : theme.borderStrong)};
  background: ${({ $active, theme }) => ($active ? theme.surface2 : "transparent")};
  cursor: pointer;
  font-weight: 600;
  color: ${({ $active, theme }) => ($active ? theme.text : theme.textSub)};
  transition: all 0.15s;

  &:hover {
    border-color: ${({ theme }) => theme.text};
    color: ${({ theme }) => theme.text};
  }
`;

export const StarsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StarBtn = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  color: ${({ $active, theme }) => ($active ? theme.text : theme.borderStrong)};
  transition: transform 0.15s, color 0.15s;
  display: flex;

  &:hover {
    transform: scale(1.1);
    color: ${({ theme }) => theme.text};
  }
`;

export const RatingValue = styled.span`
  margin-left: 16px;
  font-weight: 700;
  font-size: 20px;
  color: ${({ theme }) => theme.textMuted};
`;

export const FormTextarea = styled.textarea`
  width: 100%;
  min-height: 120px;
  background: ${({ theme }) => theme.surface2};
  border: 1px solid ${({ theme }) => theme.borderStrong};
  border-radius: 8px;
  padding: 16px;
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text};
  resize: vertical;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: ${({ theme }) => theme.textMuted};
  }

  &:focus {
    border-color: ${({ theme }) => theme.text};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.borderStrong};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

export const ToggleLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const ToggleInfo = styled.div``;

export const ToggleLabel = styled.p`
  font-weight: 700;
  color: ${({ theme }) => theme.text};
`;

export const ToggleDesc = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.textSub};
`;

export const Toggle = styled.label`
  position: relative;
  display: inline-flex;
  align-items: center;
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};
`;

export const ToggleInput = styled.input`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const ToggleTrack = styled.div`
  width: 56px;
  height: 28px;
  background: ${({ $checked, theme }) => ($checked ? theme.text : theme.surface2)};
  border-radius: 9999px;
  position: relative;
  transition: background 0.2s;
`;

export const ToggleThumb = styled.div`
  position: absolute;
  top: 2px;
  left: 2px;
  width: 24px;
  height: 24px;
  background: ${({ theme }) => theme.surface};
  border-radius: 50%;
  transition: transform 0.2s;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);

  ${({ $checked }) =>
    $checked &&
    `
    transform: translateX(28px);
  `}
`;

export const CtaRow = styled.div`
  display: flex;
  gap: 16px;
`;

export const BtnLog = styled.button`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  border-radius: 12px;
  background: ${({ theme }) => theme.text};
  color: ${({ theme }) => theme.bg};
  border: none;
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.15s;

  &:hover {
    opacity: 0.9;
  }

  &:disabled {
    background: ${({ theme }) => theme.surface2};
    color: ${({ theme }) => theme.textMuted};
    cursor: not-allowed;
    opacity: 1;
  }
`;

export const BtnCancel = styled.button`
  height: 48px;
  padding: 0 32px;
  border-radius: 12px;
  background: ${({ theme }) => theme.surface2};
  color: ${({ theme }) => theme.text};
  border: none;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.15s;

  &:hover {
    background: ${({ theme }) => theme.borderStrong};
  }
`;

export const TrendingSection = styled.div`
  padding-top: 40px;
  border-top: 1px solid ${({ theme }) => theme.borderStrong};
`;

export const TrendingHeader = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text};
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const TrendingGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);

  @media (min-width: 768px) {
    grid-template-columns: repeat(4, 1fr);
  }

  gap: 16px;
`;

export const TrendingCard = styled.div`
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

export const TrendingThumb = styled.div`
  aspect-ratio: 16/9;
  border-radius: 8px;
  background-size: cover;
  background-position: center;
  background-image: url(${({ $img }) => $img});
  background-color: ${({ theme }) => theme.surface2};
  margin-bottom: 8px;
  border: 2px solid transparent;
  transition: border-color 0.15s;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);

  ${TrendingCard}:hover & {
    border-color: ${({ theme }) => theme.text};
  }
`;

export const TrendingName = styled.p`
  font-weight: 700;
  font-size: 14px;
  color: ${({ theme }) => theme.text};
  transition: color 0.15s;

  ${TrendingCard}:hover & {
    color: ${({ theme }) => theme.text};
  }
`;

export const TrendingPlatform = styled.p`
  font-size: 12px;
  color: ${({ theme }) => theme.textMuted};
`;
