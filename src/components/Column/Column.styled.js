import styled from "styled-components";

export const ColumnRoot = styled.section`
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const ColumnTitle = styled.h2`
  margin: 0 0 15px;
  padding: 0 10px;
  color: #94A6BE;
  font-size: 14px;
  line-height: 1.2;
  font-weight: 600;
  text-transform: uppercase;
`;

export const CardsList = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;

  @media (max-width: 1200px) {
    flex-direction: row;
    overflow-x: auto;
    padding: 0 2px 8px;
  }
`;