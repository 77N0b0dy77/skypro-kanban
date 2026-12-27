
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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  color: var(--muted, #94a6be);
  font-size: 16px;
  font-weight: 500;
  text-align: center;

  .loader {
    width: 48px;
    height: 48px;
    border: 4px solid var(--border, #d4dbe5);
    border-top-color: var(--accent, #565eef);
    border-radius: 50%;
    animation: loader-spin 0.8s linear infinite;
  }

  p {
    margin: 0;
  }

  button {
    margin-top: 12px;
    padding: 10px 18px;
    border: 0;
    border-radius: 6px;
    background: var(--accent, #565eef);
    color: #fff;
    cursor: pointer;
  }

  @keyframes loader-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .loader {
      animation-duration: 2s;
    }
  }
`;

export const EmptyState = styled.div`
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--muted, #94a6be);
  font-size: 20px;
  font-weight: 500;
  text-align: center;
`;

