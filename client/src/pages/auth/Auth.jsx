// Signup.styles.jsx
import styled from "styled-components";

export const Wrapper = styled.div`
  min-height: 100vh;
  width: 100%;
  
  
  background: var(--bg-dark);
`;

export const Layout = styled.div`
  min-height: 100vh;
  max-width: 1920px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;

  @media (min-width: 1024px) {
    flex-direction: row;
  }
`;

import { Outlet } from "react-router-dom";

const Auth = () => {
  return (
    <Wrapper>
      <Layout>
        <Outlet />
      </Layout>
    </Wrapper>
  )
}

export default Auth