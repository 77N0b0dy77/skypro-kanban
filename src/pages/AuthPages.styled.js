import styled from "styled-components";

export const AuthScreen = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #eaedf5;
`;
export const AuthCard = styled.form`
  width: 100%;
  max-width: 368px;
  padding: 50px 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #fff;
  border: 1px solid #d4dbe5;
  border-radius: 10px;
  box-shadow: 0 4px 67px -12px rgba(0,0,0,.13);
  h1 { margin: 0 0 12px; font-size: 20px; text-align: center; }
  input, textarea, select {
    width: 100%;
    padding: 12px 14px;
    border: 1px solid rgba(148,166,190,.5);
    border-radius: 8px;
    font: inherit;
    font-size: 14px;
  }
  button {
    min-height: 40px;
    border: 0;
    border-radius: 4px;
    color: #fff;
    background: #565eef;
    cursor: pointer;
  }
  button:disabled { opacity: .65; cursor: wait; }
  a { color: #565eef; text-align: center; font-size: 14px; }
  .error { color: #c62828; font-size: 13px; }
`;

export const PageActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 12px;
  button {
    min-height: 40px;
    padding: 0 16px;
    border: 0;
    border-radius: 4px;
    color: #fff;
    background: #565eef;
    cursor: pointer;
  }
  button.secondary {
    color: #565eef;
    background: #fff;
    border: 1px solid #565eef;
  }
`;

export const ExitOverlay = styled.main`
  position: fixed;
  inset: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, .35);
`;
export const ExitDialog = styled.section`
  width: 100%;
  max-width: 390px;
  padding: 40px 32px;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 10px 40px rgba(26, 56, 101, .2);
  text-align: center;
  h1 { margin: 0 0 28px; font-size: 20px; }
`;
export const ExitActions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  button {
    min-height: 40px;
    border: 0;
    border-radius: 4px;
    background: #565eef;
    color: #fff;
    cursor: pointer;
  }
  button.secondary { color: #565eef; background: #fff; border: 1px solid #565eef; }
`;

export const TaskScreen = styled(AuthScreen)`
  min-height: calc(100vh - 70px);
  align-items: flex-start;
  padding-top: 40px;
`;