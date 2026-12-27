
import styled from "styled-components";

export const ColumnRoot = styled.section`
  flex: 1 1 0;
  width: 20%;
  min-width: 0;
  margin: 0;
  display: block;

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
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;

  @media screen and (max-width: 768px) {
    overflow: visible;
  }
`;
