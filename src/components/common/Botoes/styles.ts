import styled from 'styled-components'
import cores from '../../../styles/variaveis'

// Botao base
export const Botao = styled.button`
  background-color: ${cores.primario};
  color: white;
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover {
    background-color: ${cores.primarioHover};
  }
`

export const BotaoAdicionar = styled(Botao)`
  margin-bottom: 24px;
  background-color: ${cores.cadastro};
  &:hover {
    background-color: ${cores.cadastroHover};
  }
`

export const BotaoEditar = styled(Botao)`
  margin-left: 8px;
  background-color: ${cores.primario};

  &:hover {
    background-color: ${cores.primarioHover};
  }

  @media (max-width: 600px) {
    margin-left: 0;
    flex: 1;
    margin-left: 4px;
  }
`

export const BotaoRemover = styled(Botao)`
  background-color: ${cores.perigo};

  &:hover {
    background-color: ${cores.perigoHover};
  }

  @media (max-width: 600px) {
    flex: 1;
    margin-right: 4px;
  }
`

export const BotaoConfirmar = styled(Botao)`
  background-color: ${cores.perigo};
  &:hover {
    background-color: ${cores.perigoHover};
  }
`

export const BotaoCancelar = styled(Botao)`
  background-color: ${cores.secundario};
  &:hover {
    background-color: ${cores.secundarioHover};
  }
`

export const BotaoFechar = styled.button`
  position: absolute;
  top: 4px;
  right: 8px;
  background: none;
  border: none;
  color: ${cores.sucesso};
  font-size: 16px;
  cursor: pointer;
`
