import { House, CircleSlash, Bookmark, Star } from "lucide-react";

import { Aside, Nav, NavItem, Divider, } from "./LeftSidebar.styles";
const LeftSidebar = () => {
  return (
    <Aside>
      <Nav>
        <NavItem active href="#">
          <House color="white">home</House>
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
