import Feed from "./pages/feed/Feed";
import Discover from "./pages/discover/Discover";
import Root from "./pages/root/Root";
import Auth from "./pages/auth/Auth";
import Signup from "./pages/auth/sign-up/Signup";
import Signin from "./pages/auth/sign-in/Signin";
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
    ],
    
  },
  {
    path: "auth",  
    element: <Auth />,
    children: [
      {
        path: "sign-up/*",
        element: <Signup />
      },
      {
        path: "sign-in/*",
        element: <Signin />
      }
    ]
  }
]