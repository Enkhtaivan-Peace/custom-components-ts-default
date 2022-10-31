import styled from "styled-components";
import { IImg } from "./_interface";
export const ImageCss = styled.img<IImg>`
  width: ${({ width }) => (width ? `${width}px` : "100%")};
  /* aspect-ratio: 16 / 9; */
  /* object-fit: cover; */ // performance - ийг удаашруулж байна
`;
