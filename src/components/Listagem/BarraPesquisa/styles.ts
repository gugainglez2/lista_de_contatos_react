import styled from 'styled-components'
import cores from '../../../styles/variaveis'

// Barra (container principal)
export const Barra = styled.div`
  display: flex;
  align-items: center;
  background: ${cores.fundo};
  padding: 8px;
  border-radius: 4px;
  border: 1px solid transparent;
  max-width: 360px;
  margin-bottom: 24px;
  width: 100%;

  &:focus-within {
    border-color: ${cores.primario};
    box-shadow: 0 0 4px ${cores.primario};
  }
`

// Icone (ícone de lupa)
export const Icone = styled.span`
  display: flex;
  align-items: center;
  font-size: 16px;
  color: inherit;
`

// Input (campo de texto)
export const Input = styled.input`
  flex: 1;
  border: none;
  background: transparent;
  outline: none;
  font-size: 14px;
  margin-left: 8px;
  color: ${cores.texto};
`
