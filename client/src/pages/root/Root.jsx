import { ThemeProvider } from 'styled-components'
import TopNav from '../../components/layout/top-nav/TopNav'
import { OutletWrapper, Wrapper } from './Root.styles'
import { Outlet } from "react-router-dom"
import { GlobalStyles } from '../../styles/GlobalStyles'
import { useState } from 'react'
import { darkTheme, lightTheme } from '../../styles/theme'

const Root = () => {
  const [isDark, setIsDark] = useState(true);
  const theme = isDark ? darkTheme : lightTheme;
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