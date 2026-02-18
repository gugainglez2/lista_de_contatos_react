import React from 'react'
import InputMask from 'react-input-mask'
import { Campo, Instrucao } from './styles'

interface CampoProps {
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur: () => void
  invalido: boolean
  tocado: boolean
}

export const CampoNome = ({
  value,
  onChange,
  onBlur,
  invalido,
  tocado
}: CampoProps) => (
  <>
    <Campo
      type="text"
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder="Nome completo"
      $invalido={invalido}
    />
    {tocado && invalido && <Instrucao>Digite nome e sobrenome.</Instrucao>}
  </>
)

export const CampoEmail = ({
  value,
  onChange,
  onBlur,
  invalido,
  tocado
}: CampoProps) => (
  <>
    <Campo
      type="email"
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder="E-mail"
      $invalido={invalido}
    />
    {tocado && invalido && <Instrucao>Digite um e-mail válido</Instrucao>}
  </>
)

export const CampoTelefone = ({
  value,
  onChange,
  onBlur,
  invalido,
  tocado
}: CampoProps) => (
  <>
    <InputMask
      mask="(99) 99999-9999"
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder="Telefone fixo ou celular"
    >
      {(inputProps) => <Campo {...inputProps} $invalido={invalido} />}
    </InputMask>
    {tocado && invalido && (
      <Instrucao>
        Digite um telefone válido com DDD (mínimo 10 dígitos)
      </Instrucao>
    )}
  </>
)
