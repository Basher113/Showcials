import { StyledIconButton, Icon } from "./IconButton.styles";

const IconButton = ({ icon, ...props }) => {
  return (
    <StyledIconButton {...props}>
      {icon}
    </StyledIconButton>
  );
};

export default IconButton;
