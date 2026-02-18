// Imports externos
import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

// Imports internos
import { RootState } from '../../store'
import { removerContato } from '../../store/reducers/contatosSlice'
import { Item, Dados, Divisoria, Acoes } from './styles'
import { BotaoAdicionar, BotaoEditar, BotaoRemover } from '../common/Botoes'
import BarraPesquisa from './BarraPesquisa'
import Modal from './Modal'
import {
  agruparPorLetra,
  destacarTexto,
  filtrarContatos,
  formatarTelefone
} from './Funcoes'

// Componente principal
const ListaContatos: React.FC = () => {
  const contatos = useSelector((state: RootState) => state.contatos.lista)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // Estados
  const [contatoSelecionado, setContatoSelecionado] = useState<string | null>(
    null
  )
  const [busca, setBusca] = useState('')

  // Funções internas
  const confirmarRemocao = () => {
    if (contatoSelecionado) {
      dispatch(removerContato(contatoSelecionado))
      setContatoSelecionado(null)
    }
  }

  const contatosFiltrados = filtrarContatos(contatos, busca)
  const contatosOrdenados = [...contatosFiltrados].sort((a, b) =>
    a.nome.localeCompare(b.nome)
  )
  const grupos = agruparPorLetra(contatosOrdenados)

  // Renderização
  return (
    <>
      <BarraPesquisa value={busca} onChange={(e) => setBusca(e.target.value)} />

      <BotaoAdicionar onClick={() => navigate('/cadastro')} />

      {Object.keys(grupos)
        .sort()
        .map((letra) => (
          <div key={letra}>
            <Divisoria $destaque={true}>{letra}</Divisoria>

            {grupos[letra].map((contato) => (
              <Item key={contato.id}>
                <Dados>
                  <strong>{destacarTexto(contato.nome, busca)}</strong>
                  <span>{destacarTexto(contato.email, busca)}</span>
                  <span>
                    {destacarTexto(formatarTelefone(contato.telefone), busca)}
                  </span>
                </Dados>
                <Acoes>
                  {' '}
                  <BotaoRemover
                    onClick={() => setContatoSelecionado(contato.id)}
                  />
                  <BotaoEditar
                    onClick={() => navigate(`/cadastro/${contato.id}`)}
                  />
                </Acoes>
              </Item>
            ))}
          </div>
        ))}

      {contatoSelecionado && (
        <Modal
          onConfirm={confirmarRemocao}
          onCancel={() => setContatoSelecionado(null)}
        />
      )}
    </>
  )
}

export default ListaContatos
