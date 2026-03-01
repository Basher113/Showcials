import { AvatarWrap, AvatarImg } from "./Avatar.styles";

const Avatar = ({ src, alt = "User avatar", size = "md" }) => {
  
  return (
    <AvatarWrap $size={size}>
      <AvatarImg src={src} alt={alt}/>
    </AvatarWrap>
  );
};

export default Avatar;
