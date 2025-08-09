import { useHookFormMask } from 'use-mask-input'

import './App.css'
import z from 'zod'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

const registerSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  email: z.email('E-mail inválido'),
  phone: z.string().min(1,'telofone é obrigatório'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres.'),
  confirm: z.string().min(6, 'Confirmação de senha é obrigatória')
}).refine((data) => data.password === data.confirm, {
  message: 'As senhas não conferem.'
})

function App() {
  const {register, handleSubmit, formState: { errors }} = useForm({
    resolver: zodResolver(registerSchema)
  })

  const registerWithMask = useHookFormMask(register)

  function onSubmit(data){
    alert(`Usuário ${data.name} cadastrado com sucesso!`)
  }

  return (
    <>
      <h1>Formulário de Cadastro</h1>
      <form onSubmit={handleSubmit(onSubmit)} >
        <div>
          <label htmlFor='name' >Nome</label>
          <input type='text' name='name' id='name' placeholder='Nome' {...register('name')}/>
          {errors.name && <span>{errors.name.message}</span>}
        </div>
        <div>
          <label htmlFor='email' >E-mail</label>
          <input type='email' name='email' id='email' {...register('email')}/>
          {errors.email && <span>{errors.email.message}</span>}
        </div>
        <div>
          <label htmlFor='phone' >Telefone</label>
          <input type='tel' name='phone' id='phone' {...registerWithMask('phone', ['(99) 99999-9999'])}/>
          {errors.phone && <span>{errors.phone.message}</span>}
        </div>
        <div>
          <label htmlFor='password' >Senha</label>
          <input type='password' name='password' id='password' placeholder='Senha' {...register('password')}/>
          {errors.password && <span>{errors.password.message}</span>}
        </div>
        <div>
          <label htmlFor='confirm' >Confirmar senha</label>
          <input type='password' name='confirm' id='confirm' placeholder='Confirmar senha' {...register('confirm')}/>
          {errors.confirm && <span>{errors.confirm.message}</span>}
        </div>        

        <button type='submit' >Cadastrar</button>
      </form>
    </>
  )
}

export default App
