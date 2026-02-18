import styled from 'styled-components'
import { NavLink } from 'react-router-dom'
import cores from '../../styles/variaveis'

// Container
export const Container = styled.nav`
  display: flex;
  justify-content: center;
  background-color: ${cores.primario};
  padding: 12px;
  margin-bottom: 24px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
  }
`

// Aba
export const Aba = styled(NavLink)`
  color: white;
  text-decoration: none;
  margin: 0 16px;
  font-weight: bold;
  font-size: 16px;
  padding: 6px 12px;
  border-radius: 4px;

  &.active {
    background-color: ${cores.primarioHover};
  }

  &:hover {
    background-color: ${cores.secundario};
  }

  @media (max-width: 600px) {
    margin: 8px 0;
    width: 100%;
    text-align: center;
  }
`
