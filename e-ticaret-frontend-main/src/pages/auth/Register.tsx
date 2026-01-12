import { useState } from 'react';
import { Shield, Eye, EyeOff, Code, Database, Server } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { ROUTE_PATHS } from '@/constants/routes';
import { registerRequest } from '@/services/auth';
import { Input } from '@/components/ui/Input';
import { extractErrorMessage } from '@/lib/error-handler';
import { toast } from '@/lib/toast';
import { registerSchema, type RegisterSchema } from '@/types/schemas';

export const Register = () => {
  const navigate = useNavigate();

  const [showPass, setShowPass] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  const registerMutation = useMutation({
    mutationFn: registerRequest,
  });

  const onSubmit = async (data: RegisterSchema) => {
    const { username, email, password } = data;

    await registerMutation.mutateAsync({
      username,
      email,
      password,
    });

    toast.success('Registration successful. Please sign in.');
    navigate(ROUTE_PATHS.login);
  };

  const renderBackgroundShapes = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* 1. Izgara Deseni (Grid Pattern) */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] bg-[linear-gradient(#6366f1_1px,transparent_1px),linear-gradient(90deg,#6366f1_1px,transparent_1px)] bg-[length:40px_40px]"></div>

      {/* 2. Büyük Renkli Işıklar (Gradient Blobs) */}
      <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-purple-500/20 dark:bg-purple-900/20 blur-[120px] animate-pulse"></div>
      <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-indigo-500/20 dark:bg-indigo-900/20 blur-[120px] animate-pulse delay-1000"></div>
      <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-blue-400/10 dark:bg-blue-800/10 blur-[100px] animate-pulse delay-2000"></div>

      {/* 3. Dekoratif Yüzen İkonlar (Floating Icons) */}
      <div className="absolute top-24 left-[15%] opacity-10 text-indigo-900 dark:text-indigo-100 hidden md:block transform -rotate-12">
        <Code size={64} />
      </div>
      <div className="absolute bottom-32 right-[15%] opacity-10 text-purple-900 dark:text-purple-100 hidden md:block transform rotate-12">
        <Shield size={80} />
      </div>
      <div className="absolute top-1/3 right-[20%] opacity-5 text-blue-900 dark:text-blue-100 hidden md:block">
        <Database size={56} />
      </div>
      <div className="absolute bottom-20 left-[10%] opacity-5 text-emerald-900 dark:text-emerald-100 hidden md:block transform -rotate-6">
        <Server size={60} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex w-full bg-slate-50 dark:bg-[#0B1120] relative overflow-hidden items-center justify-center transition-all duration-500">

      {renderBackgroundShapes()}

      {/* Main Form Container */}
      <div className="w-full flex items-center justify-center p-6 md:p-12 transition-all duration-500 relative z-10">
        <div className="w-full max-w-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-10 md:p-16 rounded-[2.5rem] shadow-2xl border border-white/50 dark:border-slate-700/50 ring-1 ring-gray-900/5">

          <div className="space-y-8 animate-fade-in">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-sm font-bold mb-6">🚀 Join 1,000+ Developers</div>

              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
                Create your account
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                Start shipping your projects faster today. No credit card required.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-2 gap-6">
                <div className="group">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 tracking-wide group-focus-within:text-indigo-500">Username</label>
                  <Input
                    {...register('username')}
                    type="text"
                    placeholder="username"
                    aria-label="Username"
                  />
                  {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
                </div>
                <div className="group">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 tracking-wide group-focus-within:text-indigo-500">Email Address</label>
                  <Input
                    {...register('email')}
                    type="email"
                    placeholder="name@gmail.com"
                    aria-label="Email"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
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
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
              </div>
              <div className="group">
                <div className="flex justify-between mb-2">
                  <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide group-focus-within:text-indigo-500">Confirm Password</label>
                </div>
                <Input
                  {...register('confirmPassword')}
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  aria-label="Confirm Password"
                />
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
              </div>

              <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/30">
                <div className="mt-0.5 text-blue-600 dark:text-blue-400 shrink-0"><Shield size={16} /></div>
                <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                  Your data is secure. By creating an account, you agree to our <button type="button" onClick={() => navigate(ROUTE_PATHS.terms)} className="underline font-bold hover:text-blue-800 dark:hover:text-blue-200 transition-colors">Terms</button>.
                </p>
              </div>

              {registerMutation.isError && (
                <p className="text-red-500 text-sm">
                  {extractErrorMessage(registerMutation.error, 'Registration failed')}
                </p>
              )}

              <Button disabled={registerMutation.isPending} className="w-full h-12 text-base shadow-l shadow-indigo-500/20 font-semibold transform hover:-translate-y-0.5 transition-all">
                {registerMutation.isPending ? 'Creating Account...' : 'Create Free Account'}
              </Button>
            </form>

            <p className="text-center text-gray-500 dark:text-gray-400 text-sm">
              Already have an account?{" "}
              <button
                onClick={() => navigate(ROUTE_PATHS.login)}
                className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline transition-colors"
              >
                Log in
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
