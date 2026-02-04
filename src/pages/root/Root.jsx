import TopNav from '../../components/layout/top-nav/TopNav'
import { OutletWrapper, Wrapper } from './Root.styles'
import { Outlet } from "react-router-dom"

const Root = () => {
  return (
    <>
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