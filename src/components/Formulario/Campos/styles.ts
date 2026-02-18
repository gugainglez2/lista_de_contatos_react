import { styled } from 'styled-components'
import cores from '../../../styles/variaveis'

export const Campo = styled.input<{ $invalido?: boolean }>`
  padding: 8px;
  border: 1px solid ${({ $invalido }) => ($invalido ? cores.perigo : '#ccc')};
  border-radius: 4px;
  margin-bottom: 8px;
  width: 100%;

  &:focus {
    border-color: ${({ $invalido }) =>
      $invalido ? cores.perigo : cores.primario};
    box-shadow: 0 0 4px
      ${({ $invalido }) => ($invalido ? cores.perigo : cores.primario)};
  }
`

export const Instrucao = styled.small`
  color: ${cores.perigo};
  font-size: 12px;
  margin-bottom: 8px;
  display: block;
`
