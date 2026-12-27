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
  padding: 40px 30px 64px;

  @media (max-width: 495px) { padding: 24px 16px 90px; }
`;

export const MainContent = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 18px;

  @media (max-width: 1200px) {
    display: flex;
    flex-direction: column;
    gap: 18px;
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