import { useState, useEffect } from 'react'
import { Outlet } from "react-router-dom"
import { ThemeProvider } from 'styled-components'

import { useAuth } from '@clerk/clerk-react'

import { setTokenGetter } from '../../lib/axios'

import TopNav from '../../components/layout/top-nav/TopNav'
import { GlobalStyles } from '../../styles/GlobalStyles'
import { darkTheme, lightTheme } from '../../styles/theme'
import { OutletWrapper, Wrapper } from './Root.styles'
import { useQuery } from '@tanstack/react-query'
import { fetchCurrentUser } from '../../api/user/user.api'

const Root = () => {
  const [isDark, setIsDark] = useState(true);
  const theme = isDark ? darkTheme : lightTheme;

  const { getToken, isLoaded } = useAuth();

  useEffect(() => {
    // Provide Axios interceptor with Clerk token getter
    setTokenGetter(getToken);
  }, [getToken]);

  useQuery({
    queryKey: ["users", "me"],
    queryFn: () => fetchCurrentUser(),
    enabled: isLoaded && !!getToken, // Only run when authenticated
  })

  return (
    <>
      <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Wrapper>
        <TopNav />
        <OutletWrapper>
          <Outlet />
        </OutletWrapper>
      </Wrapper>
      </ThemeProvider>

    </>
  )
}

export default Root