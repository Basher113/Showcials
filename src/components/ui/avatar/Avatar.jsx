import React from "react";
import { AvatarWrap, AvatarImg } from "./Avatar.styles";

const Avatar = ({ src, alt = "User avatar" }) => {
  return (
    <AvatarWrap>
      <AvatarImg src={src} alt={alt} />
    </AvatarWrap>
  );
};

export default Avatar;
