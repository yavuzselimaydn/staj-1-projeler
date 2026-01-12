import { useRef, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowRight, Box, Lock, RefreshCw, User } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { useNavigate, useLocation } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { useAppDispatch } from '@/hooks/store'
import { loginSuccess } from '@/store/authSlice'
import { ROUTES } from '@/constants/routes'
import { authApi } from '@/services/authApi'

const loginSchema = z.object({
  usernameOrEmail: z.string().min(1, 'Kullanıcı adı veya email gerekli'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalı'),
})

type LoginFormValues = z.infer<typeof loginSchema>

export const LoginPage = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [errorMsg, setErrorMsg] = useState('')
  const valuesRef = useRef<LoginFormValues>({ usernameOrEmail: '', password: '' })
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { usernameOrEmail: '', password: '' },
  })

  const mutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      dispatch(
        loginSuccess({
          user: { name: data.username, email: valuesRef.current.usernameOrEmail },
          token: data.accessToken,
          refreshToken: data.refreshToken,
          tokenExpiresAt: data.accessTokenExpiresAt,
        }),
      )
      const redirectTo = (location.state as { from?: { pathname?: string } })?.from?.pathname || ROUTES.dashboard
      navigate(redirectTo, { replace: true })
    },
    onError: (err: unknown) => {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Giriş başarısız'
      setErrorMsg(message)
    },
  })

  const onSubmit = (values: LoginFormValues) => {
    setErrorMsg('')
    valuesRef.current = values
    mutation.mutate(values)
  }

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center relative overflow-hidden font-sans">
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse"
        style={{ animationDelay: '2s' }}
      />

      <div className="relative z-10 w-full max-w-md p-8 sm:p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl animate-slide-up">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <Box size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-center text-white tracking-tight">Admin Portal</h2>
          <p className="text-center text-slate-400 mt-2 text-sm">Enter your credentials to access the dashboard.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Username or Email</label>
            <div className="relative group">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors"
                size={20}
              />
              <input
                type="text"
                {...register('usernameOrEmail')}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3.5 pl-12 pr-4 text-slate-200 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-600"
                placeholder="admin@example.com"
              />
            </div>
            {errors.usernameOrEmail && <p className="text-xs text-red-400 ml-1">{errors.usernameOrEmail.message}</p>}
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Password</label>
            </div>
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors"
                size={20}
              />
              <input
                type="password"
                {...register('password')}
                className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3.5 pl-12 pr-4 text-slate-200 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-600"
                placeholder="••••••••"
              />
            </div>
            {errors.password && <p className="text-xs text-red-400 ml-1">{errors.password.message}</p>}
          </div>

          {errorMsg && <div className="text-xs text-red-400 bg-red-900/30 border border-red-500/40 rounded-md px-3 py-2">{errorMsg}</div>}

          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/50 hover:shadow-indigo-600/50 relative overflow-hidden group flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {mutation.isPending ? (
              <RefreshCw className="animate-spin" size={20} />
            ) : (
              <>
                <span className="relative z-10">Sign In</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <span className="text-xs text-slate-500">Forgot your password?</span>
        </div>
      </div>

      <div className="absolute bottom-6 text-slate-600 text-xs">&copy; 2023 StarterKit Admin. Secure Access Only.</div>
    </div>
  )
}
