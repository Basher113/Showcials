import { House, CircleSlash, Bookmark, Star } from "lucide-react";

import { Aside, Nav, NavItem, Divider, } from "./LeftSidebar.styles";
import { useTheme } from "styled-components";
const LeftSidebar = () => {
  const theme = useTheme();
  return (
    <Aside>
      <Nav>
        <NavItem active href="#">
          <House color={theme.text} >home</House>
          Feed
        </NavItem>

        <NavItem href="#">
          <CircleSlash />
          Discover
        </NavItem>

        <NavItem href="#">
          <Bookmark />
          Watchlist
        </NavItem>

        <NavItem href="#">
          <Star />
          Top Rated
        </NavItem>
      </Nav>

      <Divider />

      
    </Aside>
  );
};

export default LeftSidebar;
