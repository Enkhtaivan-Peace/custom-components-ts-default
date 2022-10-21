import styled from "styled-components";

export const TableWrapper = styled.div`
  width: 100%;
  border-collapse: collapse;
  border: none;
`;

export const TableHeaderCell = styled.th`
  background-color: "#f1f1f1";
  padding: 12;
  font-weight: 500;
  text-align: left;
  font-size: 14;
  color: "#2c3e50";
  :first-child {
    border-top-left-radius: 12;
  }
  :last-child {
    border-top-right-radius: 12;
  }
`;

export const TableRowItem = styled.tr`
  cursor: auto;
  :nth-child(odd) {
    background-color: #f9f9f9;
  }
  :last-child {
    border-bottom-left-radius: 12;
  }
  :last-child {
    border-bottom-right-radius: 12;
  }
`;

export const TableCell = styled.td`
  padding: 12;
  font-size: 14;
  color: grey;
`;
