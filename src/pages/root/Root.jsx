import TopNav from '../../components/layout/top-nav/TopNav'
import { GlobalStyles } from '../../index.styles'
import { OutletWrapper, Wrapper } from './Root.styles'
import { Outlet } from "react-router-dom"

const Root = () => {
  return (
    <>
      <GlobalStyles />
      <Wrapper>
        <TopNav />
        <OutletWrapper>
          <Outlet />
        </OutletWrapper>
      </Wrapper>
      

    </>
  )
}

export default Root