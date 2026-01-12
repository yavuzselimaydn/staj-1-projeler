import { useEffect, useState } from 'react';
import { Eye, EyeOff, Star } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { extractErrorMessage } from '@/lib/error-handler';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ROUTE_PATHS } from '@/constants/routes';
import { loginRequest } from '@/services/auth';
import benImage from '@/assets/ben.jpeg';
import { toast } from '@/lib/toast';
import { loginSchema, type LoginSchema } from '@/types/schemas';
import { useAppDispatch } from '@/store/hooks';
import { login } from '@/store/slices/authSlice';

export const AuthForm = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showPass, setShowPass] = useState(false);
  const googleOAuthUrl = (import.meta.env.VITE_GOOGLE_OAUTH_URL)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: loginRequest,
  });

  useEffect(() => {
    const error = searchParams.get('error');
    const message = searchParams.get('message');

    if (error && message) {
      toast.error(message);
      window.history.replaceState(null, '', window.location.pathname);
    }
  }, [searchParams]);


  const onSubmit = async (data: LoginSchema) => {
    const response = await loginMutation.mutateAsync({
      usernameOrEmail: data.usernameOrEmail,
      password: data.password,
    });

    const username = response.username || data.usernameOrEmail.split('@')[0] || 'User';

    dispatch(login({ 
      user: {
        username,
      },
      tokens: {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        accessTokenExpiresAt: response.accessTokenExpiresAt,
      },
    }));

    navigate(ROUTE_PATHS.dashboard);
  };

  return (
    <div className="min-h-screen flex w-full bg-white dark:bg-[#0F172A] transition-all duration-500">
      
      {/* Left Side: Visual (SADECE LOGIN) */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center p-12 h-screen sticky top-0">
           <div className="absolute inset-0">
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-indigo-600/20 to-purple-900/40 z-10"></div>
               <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" alt="Abstract" className="w-full h-full object-cover opacity-30" />
           </div>
           <div className="relative z-20 max-w-md text-white">
              <div className="mb-12">
                 <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-3xl shadow-xl mb-8">S</div>
                 <h1 className="text-5xl font-extrabold mb-6 leading-tight tracking-tight">Start building your dream project.</h1>
                 <p className="text-xl text-slate-300 leading-relaxed">Join 1,000+ developers shipping faster with SaaSify's production-ready templates.</p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
                 <div className="flex text-amber-400 mb-4"><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /><Star size={20} fill="currentColor" /></div>
                 <p className="text-slate-200 text-lg italic mb-6 leading-relaxed">"This is the best investment I've made for my freelance career. The code quality is unmatched."</p>
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden">
                       <img src={benImage} alt="Yavuz Selim Aydın" className="w-full h-full object-cover" />
                    </div>
                    <div>
                       <div className="font-bold text-white">Yavuz Selim Aydın</div>
                       <div className="text-sm text-slate-400">Senior Frontend Dev</div>
                    </div>
                 </div>
              </div>
           </div>
      </div>

      {/* Right Side / Main Form Container */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 transition-all duration-500 relative z-10">
         <div className="w-full max-w-md">
            
               <div className="space-y-8 animate-fade-in">
                  <div className="text-center lg:text-left">
                     
                     <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                        Welcome back
                     </h2>
                     <p className="text-gray-500 dark:text-gray-400 text-lg">
                        Enter your details to access your account.
                     </p>
                  </div>

                  {/* Login Only: Social Buttons */}
                    <>
                      <div className="space-y-4">
                         <button
                           type="button"
                           onClick={() => {
                             window.location.href = googleOAuthUrl;
                           }}
                           className="w-full h-12 flex items-center justify-center gap-3 rounded-xl border border-gray-200 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all text-gray-700 dark:text-gray-300 font-semibold text-base bg-white dark:bg-slate-900"
                         >
                            <svg className="w-6 h-6" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                            Sign in with Google
                         </button>
                      </div>
                      <div className="relative flex py-2 items-center">
                         <div className="flex-grow border-t border-gray-200 dark:border-slate-700"></div>
                         <span className="flex-shrink mx-4 text-gray-400 text-xs uppercase font-bold tracking-wider">Or continue with</span>
                         <div className="flex-grow border-t border-gray-200 dark:border-slate-700"></div>
                      </div>
                    </>

                  <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>

                     <div className="group">
                        <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 tracking-wide group-focus-within:text-indigo-500">
                          Email or Username
                        </label>
                        <Input
                          {...register('usernameOrEmail')}
                          type="text"
                          placeholder="email or username"
                          aria-label="Email or Username"
                          autoComplete="username"
                        />
                        {errors.usernameOrEmail && <p className="text-red-500 text-xs mt-1">{errors.usernameOrEmail.message}</p>}
                     </div>
                     
                     <div className="group">
                        <div className="flex justify-between mb-2">
                           <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide group-focus-within:text-indigo-500">Password</label>
                        </div>
                        <div className="relative">
                           <Input 
                              {...register('password')}
                              type={showPass ? "text" : "password"} 
                              placeholder="••••••••" 
                              aria-label="Password"
                              autoComplete="current-password"
                           />
                           <button
                              type="button"
                              onClick={() => setShowPass(!showPass)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                           >
                              {showPass ? <EyeOff size={20}/> : <Eye size={20}/>}
                           </button>
                        </div>
                        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
                        {/* Forgot Password Link - Placed below input */}
                           <div className="flex justify-end mt-2">
                              <button
                                type="button"
                                onClick={() => navigate(ROUTE_PATHS.forgotPassword)} 
                                className="text-sm text-indigo-600 dark:text-indigo-400 font-semibold hover:underline transition-colors"
                              >
                                Forgot Password?
                              </button>
                           </div>
                     </div>

                     {loginMutation.isError && (
                       <p className="text-red-500 text-sm">
                         {extractErrorMessage(loginMutation.error, 'Login failed')}
                       </p>
                     )}

                     <Button
                        disabled={loginMutation.isPending}
                        isLoading={loginMutation.isPending}
                        loadingText="Signing In..."
                        className="w-full h-12 text-base shadow-l shadow-indigo-500/20 font-semibold transform hover:-translate-y-0.5 transition-all"
                     >
                        Sign In
                     </Button>
                  </form>

                  <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
                     Don't have an account?{" "}
                     <button 
                        onClick={() => navigate(ROUTE_PATHS.register)}
                        className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline transition-colors"
                     >
                        Sign up
                     </button>
                  </p>
               </div>
         </div>
      </div>
    </div>
  );
};
