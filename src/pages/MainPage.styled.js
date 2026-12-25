
import styled from "styled-components";

export const BoardToolbar = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;

  button {
    min-height: 40px;
    padding: 0 18px;
    border: 0;
    border-radius: 6px;
    color: #fff;
    background: var(--accent, #565eef);
    cursor: pointer;
    transition: background .2s ease;
  }

  button:hover {
    background: var(--accent-hover, #33399b);
  }

  @media (max-width: 495px) {
    justify-content: stretch;

    button {
      width: 100%;
    }
  }
`;
