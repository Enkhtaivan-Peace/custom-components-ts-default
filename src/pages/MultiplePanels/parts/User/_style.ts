import styled from "styled-components";
export const UserStyled = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px;
  transition: var(--transition);
  button svg {
    font-size: var(--font-size-xxl);
  }
  :hover {
    background-color: var(--color-light);
  }
`;

export const UsersStyled = styled.div``;

export const AddUserStyled = styled.div`
  padding: 10px;
`;

export const ActiveUsersStyled = styled.div`
  /* padding: 10px; */
`;
export const ActivePerUser = styled.div`
  padding: 15px 10px;
`;
