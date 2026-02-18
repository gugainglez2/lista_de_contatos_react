import { BotaoConfirmar, BotaoCancelar } from '../../common/Botoes'
import { ModalOverlay, ModalContent, ModalActions } from './styles'

// Props
interface Props {
  onConfirm: () => void
  onCancel: () => void
}

// Componente
const Modal = ({ onConfirm, onCancel }: Props) => (
  <ModalOverlay>
    <ModalContent>
      <p>Deseja realmente remover este contato?</p>
      <ModalActions>
        <BotaoConfirmar onClick={onConfirm} />
        <BotaoCancelar onClick={onCancel} />
      </ModalActions>
    </ModalContent>
  </ModalOverlay>
)

export default Modal
