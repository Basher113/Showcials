import Feed from "./pages/feed/Feed";
import Discover from "./pages/discover/Discover";
import Root from "./pages/root/Root";

export const routes = [
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "feed",
        element: <Feed />
      },
      {
        path: "discover",
        element: <Discover />
      }
    ]
  }
]