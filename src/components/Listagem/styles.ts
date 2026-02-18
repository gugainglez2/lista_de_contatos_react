import styled from 'styled-components'
import cores from '../../styles/variaveis'

export const Divisoria = styled.div<{ $destaque?: boolean }>`
  font-size: 18px;
  font-weight: bold;
  margin: 16px 0;
  padding: 4px 0;
  border-bottom: 2px solid
    ${({ $destaque }) => ($destaque ? cores.primario : cores.fundo)};
  color: ${({ $destaque }) => ($destaque ? cores.primario : cores.texto)};
`

export const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f5f5f5;
  padding: 12px;
  margin-bottom: 8px;
  border-radius: 4px;

  /* Media Query para Celular */
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
`

export const Dados = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.4;
  word-break: break-all;
`

export const Acoes = styled.div`
  display: flex;

  @media (max-width: 600px) {
    width: 100%;
    justify-content: space-between; /* Botões ocupam as extremidades ou ficam juntos */
    border-top: 1px solid #ddd;
    padding-top: 10px;
  }
`
