// src/styles/styled.d.ts
import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      black: string;
      white: string;
      offBlack: string;
      background: string;
      gray900: string;
      gray600: string;
      gray500: string;
      gray300: string;
      gray200: string;
      gray100: string;
      bluegray: string;
      purple900: string;
      purple500: string;
      purple500Opacity55: string;
      purple400: string;
      salmon: string;
      salmonOpacity33: string;
      complementary: string;
    };
  }
}
