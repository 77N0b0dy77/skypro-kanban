
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import {
  HeaderRoot,
  HeaderContainer,
  HeaderInner,
  Logo,
  Navigation,
  CreateButton,
  UserButton
} from "./Header.styled";

import {
  UserPopup,
  UserName,
  UserMail,
  ThemeRow,
  ThemeSwitch,
  LogoutButton
} from "../PopUser/PopUser.styled";

function Header() {
  const [isVisible, setIsVisible] = useState(false);

  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark"
  );

  const { user } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDark);

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleLogout = () => {
    setIsVisible(false);

    navigate("/exit", {
      state: {
        backgroundLocation: location,
      },
    });
  };

  return (
    <HeaderRoot>
      <HeaderContainer>
        <HeaderInner>
          <Logo as={Link} to="/" aria-label="На главную">
            <img src="/logo.svg" alt="Skypro" />
          </Logo>

          <Navigation>
            <CreateButton
              type="button"
              as={Link}
              to="/tasks/new"
            >
              Создать новую задачу
            </CreateButton>

            <UserButton
              type="button"
              aria-expanded={isVisible}
              onClick={() => setIsVisible((visible) => !visible)}
            >
              {user?.name || "Пользователь"}
            </UserButton>

            {isVisible && (
              <UserPopup>
                <UserName>
                  {user?.name || "Пользователь"}
                </UserName>

                <UserMail>
                  {user?.email || user?.login || ""}
                </UserMail>

                <ThemeRow>
                  <span>Тёмная тема</span>

                  <ThemeSwitch
                    type="checkbox"
                    checked={isDark}
                    onChange={(event) =>
                      setIsDark(event.target.checked)
                    }
                    aria-label="Переключить тёмную тему"
                  />
                </ThemeRow>

                <LogoutButton
                  type="button"
                  onClick={handleLogout}
                >
                  Выйти
                </LogoutButton>
              </UserPopup>
            )}
          </Navigation>
        </HeaderInner>
      </HeaderContainer>
    </HeaderRoot>
  );
}

export default Header;
