// Imports externos
import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'

// Imports internos
import {
  adicionarContato,
  editarContato
} from '../../store/reducers/contatosSlice'

import {
  MensagemFeedback,
  validarEmail,
  validarNome,
  validarTelefone
} from './Validacoes'

import { RootState } from '../../store'
import { Form, Titulo } from './styles'
import { BotaoAdicionar as BotaoAdicionarStyled } from '../common/Botoes/styles'
import { BotaoAdicionar } from '../common/Botoes'
import { CampoEmail, CampoNome, CampoTelefone } from './Campos'

// Componente principal
const FormularioContato: React.FC = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { id } = useParams()
  const contatoEditando = useSelector((state: RootState) =>
    state.contatos.lista.find((c) => c.id === id)
  )

  // Estados
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [mensagem, setMensagem] = useState<string | null>(null)

  const [nomeTocado, setNomeTocado] = useState(false)
  const [emailTocado, setEmailTocado] = useState(false)
  const [telefoneTocado, setTelefoneTocado] = useState(false)

  // Validações
  const nomeValido = validarNome(nome)
  const emailValido = validarEmail(email)
  const telefoneValido = validarTelefone(telefone)

  // Preenche ou limpa os campos conforme edição/cadastro
  useEffect(() => {
    if (contatoEditando) {
      setNome(contatoEditando.nome)
      setEmail(contatoEditando.email)
      setTelefone(contatoEditando.telefone)
    } else {
      setNome('')
      setEmail('')
      setTelefone('')
      setNomeTocado(false)
      setEmailTocado(false)
      setTelefoneTocado(false)
    }
  }, [contatoEditando])

  // Faz mensagem desaparecer após 3s
  useEffect(() => {
    if (mensagem) {
      const timer = setTimeout(() => setMensagem(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [mensagem])

  // Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!nomeValido) {
      setMensagem('Digite nome e sobrenome.')
      return
    }
    if (!emailValido) {
      setMensagem('Digite um e-mail válido.')
      return
    }
    if (!telefoneValido) {
      setMensagem('Digite um telefone válido com DDD.')
      return
    }

    if (contatoEditando) {
      dispatch(editarContato({ id: id!, nome, email, telefone }))
      setMensagem('Contato atualizado com sucesso!')
      setTimeout(() => navigate('/'), 1500)
    } else {
      dispatch(adicionarContato({ id: uuidv4(), nome, email, telefone }))
      setMensagem('Contato adicionado com sucesso!')

      setNome('')
      setEmail('')
      setTelefone('')
      setNomeTocado(false)
      setEmailTocado(false)
      setTelefoneTocado(false)
    }
  }

  // Renderização
  return (
    <>
      {contatoEditando && (
        <BotaoAdicionar onClick={() => navigate('/cadastro')} />
      )}
      <Titulo>
        {contatoEditando ? 'Editar Contato' : 'Cadastrar Novo Contato'}
      </Titulo>

      <Form onSubmit={handleSubmit}>
        <CampoNome
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          onBlur={() => setNomeTocado(true)}
          invalido={nomeTocado && !nomeValido}
          tocado={nomeTocado}
        />

        <CampoEmail
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setEmailTocado(true)}
          invalido={emailTocado && !emailValido}
          tocado={emailTocado}
        />

        <CampoTelefone
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          onBlur={() => setTelefoneTocado(true)}
          invalido={telefoneTocado && !telefoneValido}
          tocado={telefoneTocado}
        />

        <BotaoAdicionarStyled type="submit">
          {contatoEditando ? 'Salvar alterações' : 'Adicionar contato'}
        </BotaoAdicionarStyled>

        {mensagem && (
          <MensagemFeedback
            mensagem={mensagem}
            onClose={() => setMensagem(null)}
          />
        )}
      </Form>
    </>
  )
}

export default FormularioContato
