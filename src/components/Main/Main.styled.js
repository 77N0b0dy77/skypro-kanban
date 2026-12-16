
import styled from "styled-components";

export const MainRoot = styled.main`
  width: 100%;
  min-height: calc(100vh - 70px);
  background: #EAEEF6;
`;

export const MainContainer = styled.div`
  width: 100%;
  max-width: 1260px;
  margin: 0 auto;
  padding: 25px 30px 49px;

  @media screen and (max-width: 1200px) {
    padding-top: 40px;
    padding-bottom: 64px;
  }

  @media screen and (max-width: 495px) {
    padding-right: 16px;
    padding-left: 16px;
  }
`;

export const MainContent = styled.div`
  width: 100%;
  display: flex;

  @media screen and (max-width: 1200px) {
    display: block;
  }
`;

export const Loading = styled.div`
  width: 100%;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94A6BE;
  font-size: 20px;
  font-weight: 500;
  text-align: center;
`;
