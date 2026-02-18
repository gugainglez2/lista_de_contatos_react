// Imports externos
import React, { ElementType } from 'react'
import { FaSearch } from 'react-icons/fa'

// Imports internos
import { Barra, Icone, Input } from './styles'

// Ícone
const IconSearch = FaSearch as ElementType

// Props
interface Props {
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}

// Componente
const BarraPesquisa = ({ value, onChange }: Props) => (
  <Barra>
    <Icone>
      <IconSearch />
    </Icone>
    <Input
      type="text"
      placeholder="Pesquisar por nome, e-mail ou telefone..."
      value={value}
      onChange={onChange}
    />
  </Barra>
)

export default BarraPesquisa
