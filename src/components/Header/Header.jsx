import { useState } from "react";
import PopUser from "../PopUser/PopUser";
import {
  HeaderRoot, HeaderContainer, HeaderInner, Logo, Navigation,
  CreateButton, UserButton
} from "./Header.styled";

function Header() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <HeaderRoot>
      <HeaderContainer>
        <HeaderInner>
          <Logo href="#" aria-label="На главную">
            <img src="/logo.svg" alt="Skypro" />
          </Logo>
          <Navigation>
            <CreateButton type="button" as="a" href="#popNewCard">
              Создать новую задачу
            </CreateButton>
            <UserButton
              type="button"
              aria-expanded={isVisible}
              onClick={() => setIsVisible((visible) => !visible)}
            >
              Ivan Ivanov
            </UserButton>
            {isVisible && <PopUser />}
          </Navigation>
        </HeaderInner>
      </HeaderContainer>
    </HeaderRoot>
  );
}

export default Header;
