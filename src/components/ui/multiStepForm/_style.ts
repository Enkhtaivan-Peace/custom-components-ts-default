import styled from "styled-components";
export const ProgressBar = styled.div`
  width: 100%;
  height: 15px;
  background-color: white;
  margin-bottom: 50px;
  overflow: hidden;
  border-radius: var(--border-radius);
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
  background: var(--color-primary);
  transition: var(--transition);
`;

export const FormContainer = styled.div<{}>``;

export const MultiStepWrapper = styled.div``;
