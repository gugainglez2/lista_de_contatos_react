import { MensagemSucesso } from './styles'
import { BotaoFechar } from '../../common/Botoes'

interface Props {
  mensagem: string
  onClose: () => void
}

export const MensagemFeedback = ({ mensagem, onClose }: Props) => (
  <MensagemSucesso>
    {mensagem}
    <BotaoFechar onClick={onClose} />
  </MensagemSucesso>
)

export const validarTelefone = (telefone: string) => {
  const apenasNumeros = telefone.replace(/\D/g, '')
  return apenasNumeros.length >= 10 && apenasNumeros.length <= 11
}

export const validarNome = (nome: string) => {
  const partes = nome.trim().split(' ')
  return partes.length >= 2 && partes.every((p) => p.length >= 2)
}

export const validarEmail = (email: string) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}
