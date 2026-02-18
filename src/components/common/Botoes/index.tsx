// Imports externos
import { ElementType } from 'react'
import { FaPlus, FaTrash, FaEdit, FaCheck } from 'react-icons/fa'

// Imports internos
import {
  BotaoAdicionar as BotaoAdicionarStyled,
  BotaoRemover as BotaoRemoverStyled,
  BotaoEditar as BotaoEditarStyled,
  BotaoConfirmar as BotaoConfirmarStyled,
  BotaoCancelar as BotaoCancelarStyled,
  BotaoFechar as BotaoFecharStyled
} from './styles'

// Ícones
const IconCheck = FaCheck as ElementType
const IconPlus = FaPlus as ElementType
const IconTrash = FaTrash as ElementType
const IconEdit = FaEdit as ElementType

// Componentes
export const BotaoAdicionar = ({ onClick }: { onClick: () => void }) => (
  <BotaoAdicionarStyled onClick={onClick}>
    <IconPlus />
    Adicionar Contato
  </BotaoAdicionarStyled>
)

export const BotaoRemover = ({ onClick }: { onClick: () => void }) => (
  <BotaoRemoverStyled onClick={onClick}>
    <IconTrash />
    Remover
  </BotaoRemoverStyled>
)

export const BotaoEditar = ({ onClick }: { onClick: () => void }) => (
  <BotaoEditarStyled onClick={onClick}>
    <IconEdit />
    Editar
  </BotaoEditarStyled>
)

export const BotaoConfirmar = ({ onClick }: { onClick: () => void }) => (
  <BotaoConfirmarStyled onClick={onClick}>
    <IconCheck />
    Sim
  </BotaoConfirmarStyled>
)

export const BotaoCancelar = ({ onClick }: { onClick: () => void }) => (
  <BotaoCancelarStyled onClick={onClick}>Cancelar</BotaoCancelarStyled>
)

export const BotaoFechar = ({ onClick }: { onClick: () => void }) => (
  <BotaoFecharStyled onClick={onClick}>x</BotaoFecharStyled>
)
