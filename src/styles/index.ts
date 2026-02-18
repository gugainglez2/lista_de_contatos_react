import styled, { createGlobalStyle } from 'styled-components'
import cores from './variaveis'

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    text-decoration: none;
  }

  body {
    font-family: Roboto, sans-serif;
    background-color: ${cores.fundo};
    color: ${cores.texto};
  }
`
export const MainContainer = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 16px;
`
