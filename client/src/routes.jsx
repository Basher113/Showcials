import Feed from "./pages/feed/Feed";
import Discover from "./pages/discover/Discover";
import LogShow from "./pages/log-show/LogShow";
import Profile from "./pages/profile/Profile";
import Root from "./pages/root/Root";
import Auth from "./pages/auth/Auth";
import Signup from "./pages/auth/sign-up/Signup";
import Signin from "./pages/auth/sign-in/Signin";
import ReviewPage from "./pages/review/ReviewPage";
import LandingPage from "./pages/landing-page/LandingPage";
export const routes = [
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "",
        element: <Feed />,
        children: [
          {
            path: "review/:id",
            element: <ReviewPage />
          },
        ]
      },
      {
        path: "discover",
        element: <Discover />
      },
      {
        path: "log-show",
        element: <LogShow />
      },
      {
        path: "profile/:username",
        element: <Profile />
      },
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
  },
  {
    path: "home",
    element: <LandingPage />
  }
]
