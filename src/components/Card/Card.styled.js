import styled, { css } from "styled-components";

const topicPalette = {
  green: css`background: #B4FDD1; color: #06B16E;`,
  purple: css`background: #E9D4FF; color: #9A48F1;`,
  orange: css`background: #FFE4C2; color: #FF6D00;`,
  gray: css`background: #EAEEF6; color: #94A6BE;`,
};

export const CardItem = styled.article`
  width: 100%;
  min-width: 0;
  animation: card-appear .35s ease both;

  @keyframes card-appear {
    from { opacity: 0; transform: translateY(5px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @media (max-width: 1200px) { width: 230px; flex: 0 0 230px; }
`;

export const CardSurface = styled.div`
  width: 100%;
  min-height: 130px;
  padding: 15px 13px;
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(26, 56, 101, .04);
  transition: box-shadow .2s ease, transform .2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(26, 56, 101, .10);
  }
`;

export const CardTop = styled.div`
  width: 100%;
  min-height: 24px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Topic = styled.span`
  max-width: calc(100% - 35px);
  padding: 5px 12px;
  overflow: hidden;
  border-radius: 18px;
  font-size: 10px;
  line-height: 10px;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
  ${({ $color }) => topicPalette[$color] || topicPalette.gray}
`;

export const MoreLink = styled.a`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding: 3px;
  border-radius: 4px;

  &:hover { background: #EAEEF6; }
`;

export const MoreDot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #94A6BE;
`;

export const CardBody = styled.div`
  flex: 1;
  min-height: 64px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;

  > a { color: inherit; }
`;

export const CardTitle = styled.h3`
  margin: 0 0 10px;
  color: #000;
  font-size: 14px;
  line-height: 18px;
  font-weight: 500;
  overflow-wrap: anywhere;

  a:hover &, &:hover { color: #565EEF; }
`;

export const CardDate = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  color: #94A6BE;
  font-size: 10px;
  line-height: 13px;
  letter-spacing: .2px;
`;

export const CalendarIcon = styled.svg`
  width: 13px;
  height: 13px;
  flex: 0 0 13px;
  fill: none;
  stroke: #94A6BE;
  stroke-width: .8;
  stroke-linecap: round;
  stroke-linejoin: round;
`;