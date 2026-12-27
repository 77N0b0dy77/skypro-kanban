
import styled from "styled-components";

export const HeaderRoot = styled.header`
  width: 100%;
  margin: 0 auto;
  position: relative;
  z-index: 3;

  background: rgba(255, 255, 255, 0.88);
  box-shadow: var(--shadow);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);

  body.dark-theme & {
    background: rgba(32, 36, 48, 0.86);
    box-shadow: 0 4px 18px rgba(0, 0, 0, 0.18);
  }
`;

export const HeaderContainer = styled.div`
  width: 100%;
  max-width: 1260px;
  margin: 0 auto;
  padding: 0 30px;

  @media (max-width: 495px) {
    padding: 0 16px;
  }
`;

export const HeaderInner = styled.div`
  min-height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
  position: relative;

  @media (max-width: 495px) {
    min-height: 60px;
    padding: 0;
  }
`;

export const Logo = styled.a`
  display: inline-flex;
  align-items: center;

  img {
    display: block;
    width: 85px;
    height: auto;
  }
`;

export const Navigation = styled.nav`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20px;
  position: relative;

  @media (max-width: 495px) {
    gap: 12px;
  }
`;

export const CreateButton = styled.button`
  min-width: 178px;
  min-height: 38px;
  padding: 0 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 6px;
  background: var(--accent, #565eef);
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  transition: background .2s ease;

  &:hover {
    background: var(--accent-hover, #33399b);
  }

  @media (max-width: 495px) {
    position: fixed;
    z-index: 4;
    left: 16px;
    bottom: 20px;
    width: calc(100vw - 32px);
    min-height: 44px;
  }
`;

export const UserButton = styled.button`
  min-height: 24px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  border: 0;
  background: transparent;
  color: var(--accent, #565eef);
  font-size: 14px;

  &::after {
    content: "";
    width: 6px;
    height: 6px;
    margin-top: -4px;
    border-right: 1.8px solid currentColor;
    border-bottom: 1.8px solid currentColor;
    transform: rotate(45deg);
  }

  &:hover {
    color: var(--accent-hover, #33399b);
  }
`;
