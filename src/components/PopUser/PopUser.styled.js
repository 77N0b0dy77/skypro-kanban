import styled from "styled-components";

export const UserPopup = styled.div`
  position: absolute;
  top: 51px;
  right: 0;
  z-index: 5;
  width: 230px;
  padding: 28px 30px;
  border: 1px solid rgba(148, 166, 190, .4);
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 10px 39px rgba(26, 56, 101, .16);
  text-align: center;

  body.dark-theme & { background: #292e39; border-color: #454d5d; }
`;

export const UserName = styled.p`
  margin: 0 0 4px;
  color: #000;
  font-size: 14px;
  line-height: 21px;
  font-weight: 500;
  body.dark-theme & { color: #f3f5f9; }
`;

export const UserMail = styled.p`
  margin: 0 0 14px;
  color: #94A6BE;
  font-size: 12px;
  line-height: 18px;
  overflow-wrap: anywhere;
`;

export const ThemeRow = styled.label`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 22px;
  color: #000;
  font-size: 14px;
  body.dark-theme & { color: #f3f5f9; }
`;

export const ThemeSwitch = styled.input`
  appearance: none;
  position: relative;
  width: 30px;
  height: 16px;
  flex: 0 0 30px;
  margin: 0;
  border-radius: 20px;
  background: #EAEEF6;
  cursor: pointer;
  transition: background .2s ease;

  &::before {
    content: "";
    position: absolute;
    top: 2px;
    left: 2px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: #94A6BE;
    transition: transform .2s ease, background .2s ease;
  }

  &:checked { background: #565EEF; }
  &:checked::before { transform: translateX(14px); background: #fff; }
`;

export const LogoutButton = styled.button`
  min-width: 72px;
  min-height: 30px;
  padding: 0 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #565EEF;
  border-radius: 4px;
  background: transparent;
  color: #565EEF;
  font-size: 14px;
  transition: .2s ease;

  &:hover { background: #565EEF; color: #fff; }
`;