import { Container, Aba } from './styles'

const Header = () => (
  <Container>
    <Aba to="/" end>
      Contatos
    </Aba>
    <Aba to="/cadastro">Cadastro</Aba>
  </Container>
)

export default Header
