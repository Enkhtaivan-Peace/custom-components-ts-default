import styled from "styled-components";
export const OverLay = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  background: rgba(90, 90, 90, 0.8);
  z-index: 999;
`;
export const ModalCss = styled.div`
  width: 600px;
  padding: 10px;
  margin: 0 10px;
  background: #fff;
`;
export const ModalHeader = styled.div`
  padding: 10px;
`;
export const ModalBody = styled.div`
  padding: 10px;
  border-top: 1px solid grey;
`;
export const ModalFooter = styled.div`
  padding: 10px;
`;

export const CleanButton = styled.button`
  border: none;
  background: none;
  outline: none;
  cursor: pointer;
`;
