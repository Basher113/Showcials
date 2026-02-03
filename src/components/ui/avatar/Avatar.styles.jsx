import styled from "styled-components";

export const AvatarWrap = styled.div`
  height: 40px;
  width: 40px;
  border-radius: 999px;
  border: 2px solid var(--primary);
  overflow: hidden;
  cursor: pointer;
`;

export const AvatarImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
