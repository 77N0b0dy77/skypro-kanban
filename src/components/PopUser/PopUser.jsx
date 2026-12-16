import {
  UserPopup, UserName, UserMail, ThemeRow, ThemeSwitch, LogoutButton
} from "./PopUser.styled";

function PopUser() {
  return (
    <UserPopup>
      <UserName>Ivan Ivanov</UserName>
      <UserMail>ivan.ivanov@gmail.com</UserMail>
      <ThemeRow>
        <span>Темная тема</span>
        <ThemeSwitch type="checkbox" name="theme" aria-label="Темная тема" />
      </ThemeRow>
      <LogoutButton type="button" as="a" href="#popExit">Выйти</LogoutButton>
    </UserPopup>
  );
}

export default PopUser;
