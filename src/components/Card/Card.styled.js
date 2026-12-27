
import styled, { css } from "styled-components";

const topicPalette = {
  green: css`
    background: #B4FDD1;
    color: #06B16E;
  `,
  purple: css`
    background: #E9D4FF;
    color: #9A48F1;
  `,
  orange: css`
    background: #FFE4C2;
    color: #FF6D00;
  `,
  gray: css`
    background: #94A6BE;
    color: #FFFFFF;
  `,
};

export const CardItem = styled.article`
  width: 100%;
  min-width: 0;
  padding: 5px;
  animation: card-animation 500ms linear;

  @keyframes card-animation {
    0% {
      height: 0;
      opacity: 0;
    }
    100% {
      height: auto;
      opacity: 1;
    }
  }

  @media screen and (max-width: 1200px) {
    width: 230px;
    flex: 0 0 230px;
  }
`;

export const CardSurface = styled.div`
  width: 220px;
  height: 130px;
  background: #FFFFFF;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: stretch;
  padding: 15px 13px 19px;
`;

export const CardTop = styled.div`
  width: 100%;
  height: 20px;
  flex: 0 0 20px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Topic = styled.span`
  width: auto;
  max-width: calc(100% - 35px);
  height: 20px;
  padding: 5px 14px;
  border-radius: 18px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 10px;
  line-height: 10px;
  font-weight: 600;

  ${({ $color }) => topicPalette[$color] || topicPalette.gray}
`;

export const MoreLink = styled.a`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 2px;

  &:hover {
    background: #EAEEF6;
    border-radius: 4px;
  }
`;

export const MoreDot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #94A6BE;
`;

export const CardBody = styled.div`
  width: 100%;
  height: 64px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;

  > a {
    color: inherit;
    text-decoration: none;
  }
`;

export const CardTitle = styled.h3`
  margin: 0 0 10px;
  color: #000000;
  font-size: 14px;
  line-height: 18px;
  font-weight: 500;
  overflow-wrap: anywhere;

  &:hover {
    color: #565EEF;
  }
`;

export const CardDate = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  color: #94A6BE;
  font-size: 10px;
  line-height: 13px;
  letter-spacing: 0.2px;
`;

export const CalendarIcon = styled.svg`
  width: 13px;
  height: 13px;
  flex: 0 0 13px;
  fill: none;
  stroke: #94A6BE;
  stroke-width: 0.8;
  stroke-linecap: round;
  stroke-linejoin: round;
`;
