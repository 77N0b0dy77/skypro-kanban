
import styled from "styled-components";
import { Link } from "react-router-dom";

const sharedButtonStyle = `
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 30px;
  min-height: 30px;
  padding: 10px 14px;
  border: 0.7px solid #565EEF;
  border-radius: 4px;
  background: transparent;
  color: #565EEF;
  font-family: Roboto, sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 10px;
  letter-spacing: -0.01em;
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
  margin-top: 0px;

  &:hover:not(:disabled),
  &:active:not(:disabled),
  &:focus-visible:not(:disabled) {
    background: #565EEF;
    color: #FFFFFF;
  }

  &:focus-visible {
    outline: 2px solid rgba(86, 94, 239, 0.25);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const CreateTaskButton = styled.button`
  &&& {
    ${sharedButtonStyle}
    width: 132px;
  }
`;

export const SaveButton = styled.button`
  &&& {
    ${sharedButtonStyle}
    width: 99px;
  }
`;

export const CancelButton = styled.button`
  &&& {
    ${sharedButtonStyle}
    width: 93px;
  }
`;

export const DeleteButton = styled.button`
  &&& {
    ${sharedButtonStyle}
    width: 131px;
  }
`;

export const CloseButton = styled.button`
  &&& {
    ${sharedButtonStyle}
    width: 86px;
  }
`;

export const EditTaskButton = styled(Link)`
  &&& {
    ${sharedButtonStyle}
    width: 176px;
  }
`;
