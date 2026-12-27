
import styled from "styled-components";

export const ColumnRoot = styled.section`
  width: 20%;
  min-width: 0;
  margin: 0 auto;
  display: block;

  @media screen and (max-width: 1200px) {
    width: 100%;
  }
`;

export const ColumnTitle = styled.h2`
  margin: 15px 0;
  padding: 0 10px;
  color: #94A6BE;
  font-size: 14px;
  line-height: 1;
  font-weight: 600;
  text-transform: uppercase;
`;

export const CardsList = styled.div`
  width: 100%;
  display: block;
  position: relative;

  @media screen and (max-width: 1200px) {
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    overflow-y: hidden;
  }
`;
