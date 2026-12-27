
import styled from "styled-components";

export const ColumnRoot = styled.section`
  flex: 1 1 0;
  width: 20%;
  min-width: 0;
  margin: 0;

  @media screen and (max-width: 768px) {
    width: 100%;
    margin-bottom: 24px;
  }
`;

export const ColumnTitle = styled.h2`
  margin: 15px 0;
  padding: 0 10px;
  color: var(--muted, #94a6be);
  font-size: 14px;
  line-height: 1.3;
  font-weight: 600;
  text-transform: uppercase;
`;

export const CardsList = styled.div`
  width: 100%;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
  padding: 4px;
  border: 2px dashed
    ${({ $isOver }) => ($isOver ? "var(--accent, #565eef)" : "transparent")};
  border-radius: 12px;
  background: ${({ $isOver }) =>
    $isOver ? "rgba(86, 94, 239, 0.06)" : "transparent"};
  transition: background 0.2s ease, border-color 0.2s ease;

  @media screen and (max-width: 768px) {
    overflow: visible;
  }
`;
