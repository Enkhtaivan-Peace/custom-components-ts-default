import styled from "styled-components";
export const ProgressBar = styled.div`
  width: 100%;
  height: 15px;
  background-color: white;
  margin-bottom: 50px;
`;
export const Progress = styled.div<{ page: number }>`
  width: ${({ page }) => {
    switch (page) {
      case 0:
        return "25%";
      case 1:
        return "50%";
      case 2:
        return "75%";
      case 3:
        return "100%";
    }
  }};
  height: 15px;
  background: chocolate;
  transition: var(--transition);
`;

export const FormContainer = styled.div<{}>``;
