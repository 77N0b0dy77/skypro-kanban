
import styled from "styled-components";

export const MainRoot = styled.main`
  width: 100%;
  min-height: calc(100vh - 70px);
  background: var(--bg, #eaebf0);
  transition: background .2s ease;
`;

export const MainContainer = styled.div`
  width: 100%;
  max-width: 1260px;
  margin: 0 auto;
  padding: 30px 30px 49px;

  @media screen and (max-width: 768px) {
    padding: 24px 16px 70px;
  }

  @media screen and (max-width: 495px) {
    padding: 20px 12px 80px;
  }
`;

export const MainContent = styled.div`
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 20px;

  @media screen and (max-width: 768px) {
    display: block;
  }
`;

export const Loading = styled.div`
  width: 100%;
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted, #94a6be);
  font-size: 20px;
  font-weight: 500;
  text-align: center;
`;
