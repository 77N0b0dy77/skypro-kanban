
import styled, { css } from "styled-components";

const topicPalette = {
  green: css`
    background: #b4fdd1;
    color: #06b16e;
  `,
  purple: css`
    background: #e9d4ff;
    color: #9a48f1;
  `,
  orange: css`
    background: #ffe4c2;
    color: #ff6d00;
  `,
  gray: css`
    background: #94a6be;
    color: #fff;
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
`;


export const CardSurface = styled.div`
  width: 100%;
  min-height: 130px;
  background: #fff;
  border: 1px solid #e5e8ef;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: stretch;
  padding: 15px 13px 19px;
  box-shadow: var(--shadow);
  transition: background .2s ease, border-color .2s ease;

  body.dark-theme & {
    background: #292e39;
    border-color: #383846;
  }
`;


export const CardTop = styled.div`
  width: 100%;
  min-height: 20px;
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
    background: var(--column-bg, #eaebf0);
    border-radius: 4px;
  }
`;

export const MoreDot = styled.span`
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--muted, #94a6be);
`;

export const CardBody = styled.div`
  width: 100%;
  min-height: 64px;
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
  color: var(--text-h, #20202c);
  font-size: 14px;
  line-height: 18px;
  font-weight: 500;
  overflow-wrap: anywhere;
  transition: color .2s ease;

  body.dark-theme & {
    color: #f3f5f9;
  }

  &:hover {
    color: var(--accent, #565eef);
  }
`;


export const CardDate = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 6px;
  color: var(--muted, #94a6be);
  font-size: 10px;
  line-height: 13px;
  letter-spacing: .2px;
`;

export const CalendarIcon = styled.svg`
  width: 13px;
  height: 13px;
  flex: 0 0 13px;
  fill: none;
  stroke: var(--muted, #94a6be);
  stroke-width: .8;
  stroke-linecap: round;
  stroke-linejoin: round;
`;
