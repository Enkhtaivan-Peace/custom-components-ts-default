const fonts = {
    family: {
        bold: 'NotoSansBold',
        semiBold: 'NotoSansSemiBold',
        extraBold: 'NotoSansExtraBold',
        light: 'NotoSansLight',
        extraLight: 'NotoSansExtraLight',
        medium: 'NotoSansMedium',
        regular: 'NotoSansRegular',
        thin: 'NotoSansThin',
        thinItalic: 'NotoSansThinItalic',
    },
    size: {
        text: {
            xs: '0.5rem', // 8px
            sm: '0.7rem', // 10px
            md: '0.85rem', // 12px
            lg: '1rem', // 14px
            xl: '1.14rem', // 16px
            xxl: '1.285rem', // 18px
        },
    },
    fluidSize: {
        xs: 'clamp(0.5rem, 0.35rem + 0.5vw, 0.75rem)', // min:8px max: 12px,
        sm: 'clamp(0.5625rem, 0.375rem + 0.625vw, 0.875rem)', // min:9px max: 14px,
        default: 'clamp(0.625rem, 0.4rem + 0.75vw, 1rem)', // min: 10px max:16px
        lg: 'clamp(0.75rem, 0.525rem + 0.75vw, 1.125rem)', // min: 12px max:18px
        xl: 'clamp(0.875rem, 0.65rem + 0.75vw, 1.25rem)', // min: 14px max:20px
        xxl: 'clamp(1rem, 0.775rem + 0.75vw, 1.375rem)', // min: 16px max:22px
        xxxl: 'clamp(1.125rem, 0.9rem + 0.75vw, 1.5rem)', // min: 18px max:24px
    },
}

const spacing = {
    spaceSm: 'clamp(0.3125rem, 0.125rem + 0.625vw, 0.625rem)', // min: 5px max:10px;
    spaceMd: 'clamp(0.625rem, 0.25rem + 1.25vw, 1.25rem)', // min-10px max-20px
    spaceOval: 'clamp(1.875rem, 1.125rem + 2.5vw, 3.125rem)', // min30px max50px
}

export interface IDefaultTheme {
	fontFamily: any
	fontSize: any
	spacing: any
}

const defaultTheme = {
    fontFamily: fonts.family,
    fontSize: fonts.size,
    spacing,
}
export const lightTheme = {
    ...defaultTheme,
}
