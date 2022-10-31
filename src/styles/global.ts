import { createGlobalStyle } from "styled-components";
import "assets/fonts/font-face.css";
import { IDefaultTheme } from "./theme";

const GlobalStyle = createGlobalStyle`
    :root{
         // 480px - 1280px -ийн хооронд fluid 
        //font-family
        --font-bold: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.bold};
        --font-semi-bold: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.semiBold};
        --font-extra-bold: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.extraBold};
        --font-light: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.light};
        --font-extra-light: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.extraLight};
        --font-medium: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.medium};
        --font-regular: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.regular};
        --font-thin: ${(props) =>
          (props.theme as IDefaultTheme).fontFamily.thin};
        --font-thin-italic:${(props) =>
          (props.theme as IDefaultTheme).fontFamily.thinItalic};

        
         //font-size
        --font-size-xs: ${(props) =>
          (props.theme as IDefaultTheme).fontSize.fluid
            .xs}; // min:8px max: 12px;
        --font-size-sm:${(props) =>
          (props.theme as IDefaultTheme).fontSize.fluid
            .sm}; // min:9px max: 14px;  
        --font-size-default:${(props) =>
          (props.theme as IDefaultTheme).fontSize.fluid
            .default}; // min: 10px max:16px
        --font-size-lg:${(props) =>
          (props.theme as IDefaultTheme).fontSize.fluid
            .lg}; // min: 12px max:18px
        --font-size-xl:${(props) =>
          (props.theme as IDefaultTheme).fontSize.fluid
            .xl}; // min: 14px max:20px
        --font-size-xxl:${(props) =>
          (props.theme as IDefaultTheme).fontSize.fluid
            .xxl}; // min: 16px max:22px
        --font-size-xxxl:${(props) =>
          (props.theme as IDefaultTheme).fontSize.fluid
            .xxxl}; // min: 18px max:24px

        // colors
        --color-primary: ${(props) =>
          (props.theme as IDefaultTheme).color.primary}; 
        --color-secondary: ${(props) =>
          (props.theme as IDefaultTheme).color.secondary}; 
        --color-success: ${(props) =>
          (props.theme as IDefaultTheme).color.success};
        --color-info: ${(props) => (props.theme as IDefaultTheme).color.info};
        --color-warning: ${(props) =>
          (props.theme as IDefaultTheme).color.warning};  
        --color-danger: ${(props) =>
          (props.theme as IDefaultTheme).color.danger};
        --color-light: ${(props) => (props.theme as IDefaultTheme).color.light};
        --color-dark: ${(props) => (props.theme as IDefaultTheme).color.dark};
        
        //hoverColors
        --color-hover-primary: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.primary}; 
        --color-hover-secondary: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.secondary}; 
        --color-hover-success: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.success};
        --color-hover-info: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.info};
        --color-hover-warning: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.warning};  
        --color-hover-danger: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.danger};
        --color-hover-light: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.light};
        --color-hover-dark: ${(props) =>
          (props.theme as IDefaultTheme).hoverColor.dark};

        //spacing
        --space-xs: ${(props) =>
          (props.theme as IDefaultTheme).spacing.spaceXs}; // min 2px max: 4px
        --space-sm: ${(props) =>
          (props.theme as IDefaultTheme).spacing.spaceSm}; //min: 5px max:10px
        --space-md: ${(props) =>
          (props.theme as IDefaultTheme).spacing.spaceMd}; // min-10px max-20px
         --space-lg: ${(props) =>
           (props.theme as IDefaultTheme).spacing.spaceLg}; // min-15px max-30px
        --space-xl: ${(props) =>
          (props.theme as IDefaultTheme).spacing
            .spaceXl}; // min-20px max-40px  
         --space-xxl: ${(props) =>
           (props.theme as IDefaultTheme).spacing
             .spaceXXL}; // min-25px max-50px
        --space-xxxl: ${(props) =>
          (props.theme as IDefaultTheme).spacing
            .spaceXXXL}; // min-30px max-60px          
        --space-oval: ${(props) =>
          (props.theme as IDefaultTheme).spacing.spaceOval}; // min30px max50px
        //transition
        --transition: .3s;  

        /*** border ***/
          --border-radius: 3px;
      }
    *{
        margin:0;
        padding: 0;
        box-sizing: border-box;
    }
    ::-webkit-scrollbar{
      width: 10px;
    }

    ::-webkit-scrollbar-track{
      box-shadow: 0 0 6px rgba(0, 0, 0, 0.1);
    }
    ::-webkit-scrollbar-thumb {
      background-color:rgba(0, 0, 0, 0.2);
      border:none;
      border-radius: 10px;
    }
    html{
      scroll-behavior: smooth;
    }
    body{
       font-family: var(--font-regular);
       font-size: var(--font-size-default);
       overflow:hidden;
    }
    a{
        text-decoration: none;
    }
    li{
        list-style: none;
    }
    .active{
        background-color: #baa05f;
    }
`;
export default GlobalStyle;
