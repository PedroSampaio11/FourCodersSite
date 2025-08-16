import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`

html,
body {
    font-family: 'Onest', sans-serif;
    font-size: 10px;
    background-size: auto;
    overflow-x: hidden;
    scroll-behavior: smooth;
    -webkit-font-smoothing: antialiased;
    @media (max-width: 1180px) {
        overflow-x: hidden;
  }
  p, a{
    font-family: 'Manrope';
  }
  button{
    font-family: 'Manrope' !important;
  }
  h1,h2,h3,h4,h5,h6{
    line-height: 1;
  }
}

body {
    overflow-y: hidden; 
}

a {
    color: inherit;
    text-decoration: none;
}

* {
    box-sizing: border-box;
    margin: 0;
    padding: 0;

    &::-webkit-scrollbar {
        width: 0.6rem;
        height: 0.5rem;
        background-color: ${({ theme }) => theme.colors.background};
    }

    &::-webkit-scrollbar-thumb {
        border-radius: 5px;
        background: ${({ theme }) => theme.colors.purple500};
    }

    ::-moz-selection {
        background: ${({ theme }) => theme.colors.purple500Opacity55};
        color: #fff;
        text-shadow: none;
    }
    &::selection {
        background: ${({ theme }) => theme.colors.purple500Opacity55};
        color: #fff;
        text-shadow: none;
    }

}
    
.toastify {
    font-size: 1.2rem;
}
`;
