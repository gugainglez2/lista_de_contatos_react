import cores from '../../../styles/variaveis'
import { Contato } from '../../../models/Contato'

// Destacar texto buscado
export const destacarTexto = (texto: string, busca: string) => {
  if (!busca.trim()) return texto
  const partes = texto.split(new RegExp(`(${busca})`, 'gi'))
  return partes.map((parte, i) =>
    parte.toLowerCase() === busca.toLowerCase() ? (
      <span key={i} style={{ color: cores.destaque, fontWeight: 'bold' }}>
        {parte}
      </span>
    ) : (
      parte
    )
  )
}

// Filtro
export const filtrarContatos = (contatos: Contato[], busca: string) => {
  const termo = busca.toLowerCase().trim()
  if (!termo) return contatos

  return contatos.filter((c) => {
    const nome = c.nome.toLowerCase()
    const email = c.email.toLowerCase()
    const telefone = c.telefone.replace(/\D/g, '')
    return (
      nome.includes(termo) || email.includes(termo) || telefone.includes(termo)
    )
  })
}

// Agrupar por letra inicial
export const agruparPorLetra = (contatos: Contato[]) => {
  return contatos.reduce((acc: Record<string, Contato[]>, contato) => {
    const letra = contato.nome.trim().charAt(0).toUpperCase() || '#'

    if (!acc[letra]) acc[letra] = []
    acc[letra].push(contato)
    return acc
  }, {})
}

export const formatarTelefone = (telefone: string) => {
  const numeros = telefone.replace(/\D/g, '')

  if (numeros.length === 10) {
    // fixo
    return numeros.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
  }
  if (numeros.length === 11) {
    // celular
    return numeros.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
  }
  return telefone
}
