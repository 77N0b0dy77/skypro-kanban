import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  HeaderRoot, HeaderContainer, HeaderInner, Logo, Navigation,
  CreateButton, UserButton
} from "./Header.styled";

function Header() {
  const [isVisible, setIsVisible] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <HeaderRoot>
      <HeaderContainer>
        <HeaderInner>
          <Logo as={Link} to="/" aria-label="На главную">
            <img src="/logo.svg" alt="Skypro" />
          </Logo>
          <Navigation>
            <CreateButton type="button" as={Link} to="/tasks/new">
              Создать новую задачу
            </CreateButton>
            <UserButton type="button" aria-expanded={isVisible}
              onClick={() => setIsVisible((visible) => !visible)}>
              {user?.name || "Пользователь"}
            </UserButton>
            {isVisible && (
              <div style={{ position: "absolute", top: 51, right: 0, zIndex: 5,
                width: 230, padding: 24, background: "#fff", borderRadius: 10,
                boxShadow: "0 10px 39px rgba(26,56,101,.16)", textAlign: "center" }}>
                <p>{user?.email}</p>
                <button style={{ marginTop: 16 }} onClick={() => navigate("/exit")}>
                  Выйти
                </button>
              </div>
            )}
          </Navigation>
        </HeaderInner>
      </HeaderContainer>
    </HeaderRoot>
  );
}

export default Header;
