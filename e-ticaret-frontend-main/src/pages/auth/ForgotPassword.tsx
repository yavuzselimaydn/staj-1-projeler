import { useEffect, useRef, useState } from 'react';
import { Lock, Mail, ArrowRight, Shield, Code, Database, Server, Clock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ROUTE_PATHS } from '@/constants/routes';
import { extractErrorMessage } from '@/lib/error-handler';
import {
  forgotPasswordCodeSchema,
  forgotPasswordEmailSchema,
  forgotPasswordResetSchema,
  type ForgotPasswordCodeSchema,
  type ForgotPasswordEmailSchema,
  type ForgotPasswordResetSchema,
} from '@/types/schemas';
import {
  forgotPasswordRequest,
  resetPasswordRequest,
  validateResetTokenRequest,
} from '@/services/auth';
import { toast } from '@/lib/toast';

type ForgotPasswordStep = 'verify-email' | 'verify-code' | 'reset-password';

export const ForgotPassword = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState<ForgotPasswordStep>('verify-email');
  const [codeDigits, setCodeDigits] = useState<string[]>(Array(6).fill(''));
  const codeInputsRef = useRef<HTMLInputElement[]>([]);
  const [timeLeft, setTimeLeft] = useState(300);
  const [canResend, setCanResend] = useState(false);

  const emailForm = useForm<ForgotPasswordEmailSchema>({
    resolver: zodResolver(forgotPasswordEmailSchema),
    defaultValues: { email: '' },
  });

  const codeForm = useForm<ForgotPasswordCodeSchema>({
    resolver: zodResolver(forgotPasswordCodeSchema),
    defaultValues: { code: '' },
  });

  const resetForm = useForm<ForgotPasswordResetSchema>({
    resolver: zodResolver(forgotPasswordResetSchema),
    defaultValues: { newPassword: '', confirmPassword: '' },
  });

  const sendResetMutation = useMutation({
    mutationFn: forgotPasswordRequest,
  });

  const validateCodeMutation = useMutation({
    mutationFn: validateResetTokenRequest,
  });

  const resetPasswordMutation = useMutation({
    mutationFn: resetPasswordRequest,
  });

  const handleEmailSubmit = emailForm.handleSubmit(async (payload) => {
    try {
      await sendResetMutation.mutateAsync({ email: payload.email });
      toast.success('Şifre sıfırlama kodu gönderildi.');
      validateCodeMutation.reset();
      setTimeLeft(300);
      setCanResend(false);
      setStep('verify-code');
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Reset code could not be sent.'));
    }
  });

  const handleCodeSubmit = codeForm.handleSubmit(async (payload) => {
    try {
      const email = emailForm.getValues('email');
      await validateCodeMutation.mutateAsync({ email, code: payload.code });
      resetPasswordMutation.reset();
      setTimeLeft(300);
      setCanResend(false);
      setStep('reset-password');
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Verification failed. Please try again.'));
    }
  });

  const handleResetSubmit = resetForm.handleSubmit(async (payload) => {
    try {
      const email = emailForm.getValues('email');
      const code = codeForm.getValues('code');
      await resetPasswordMutation.mutateAsync({ email, code, newPassword: payload.newPassword });
      toast.success('Şifreniz başarıyla güncellendi. Lütfen giriş yapın.');
      navigate(ROUTE_PATHS.login);
    } catch {
      // handled via resetPasswordMutation state
    }
  });

  const handleDigitChange = (index: number, value: string) => {
    const sanitized = value.replace(/\D/g, '').slice(-1);
    const updated = codeDigits.map((digit, digitIndex) => (digitIndex === index ? sanitized : digit));
    setCodeDigits(updated);
    codeForm.setValue('code', updated.join(''));

    if (sanitized && index < codeInputsRef.current.length - 1) {
      codeInputsRef.current[index + 1]?.focus();
    }
  };

  const resetToEmailStep = () => {
    emailForm.reset();
    codeForm.reset();
    resetForm.reset();
    setCodeDigits(Array(6).fill(''));
    sendResetMutation.reset();
    validateCodeMutation.reset();
    resetPasswordMutation.reset();
    setTimeLeft(300);
    setCanResend(false);
    setStep('verify-email');
  };

  useEffect(() => {
    if (step !== 'verify-code') return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [step, canResend]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleResendCode = async () => {
    if (!canResend || sendResetMutation.isPending) return;
    const email = emailForm.getValues('email');
    if (!email) return;
    try {
      await sendResetMutation.mutateAsync({ email });
      setTimeLeft(300);
      setCanResend(false);
    } catch (error) {
      toast.error(extractErrorMessage(error, 'We could not resend the code. Please try again.'));
    }
  };

  const renderBackgroundShapes = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.07] bg-[linear-gradient(#6366f1_1px,transparent_1px),linear-gradient(90deg,#6366f1_1px,transparent_1px)] bg-[length:40px_40px]" />

      <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-purple-500/20 dark:bg-purple-900/20 blur-[120px] animate-pulse" />
      <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-indigo-500/20 dark:bg-indigo-900/20 blur-[120px] animate-pulse delay-1000" />
      <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-blue-400/10 dark:bg-blue-800/10 blur-[100px] animate-pulse delay-2000" />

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

  const renderContent = () => {
    if (step === 'verify-email') {
      return (
        <form className="space-y-8 animate-fade-in relative z-10" onSubmit={handleEmailSubmit}>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white mb-6 shadow-xl shadow-indigo-500/30 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <Lock size={32} />
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3 tracking-tight">Reset Password</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400">Don't worry, it happens. Enter your email to recover your account.</p>
          </div>
          <div className="space-y-6">
            <div className="group">
              <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 tracking-wide group-focus-within:text-indigo-500 transition-colors">
                Email Address
              </label>
              <Input
                {...emailForm.register('email')}
                type="email"
                placeholder="name@company.com"
                aria-label="Email"
              />
              {emailForm.formState.errors.email && (
                <p className="text-red-500 text-xs mt-1">{emailForm.formState.errors.email.message}</p>
              )}
            </div>
            {sendResetMutation.isError && (
              <p className="text-red-500 text-xs mt-1">
                {extractErrorMessage(sendResetMutation.error, 'Reset code could not be sent.')}
              </p>
            )}
            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold shadow-l shadow-indigo-500/30 hover:shadow-indigo-500/50 transform hover:-translate-y-0.5 transition-all"
              isLoading={emailForm.formState.isSubmitting}
            >
              Send Reset Code
            </Button>
          </div>
          <button
            type="button"
            onClick={() => navigate(ROUTE_PATHS.login)}
            className="w-full text-sm font-semibold text-gray-500 hover:text-indigo-600 dark:hover:text-white flex items-center justify-center gap-2 transition-colors mt-8"
          >
            <ArrowRight className="rotate-180" size={16} /> Return to Login
          </button>
        </form>
      );
    }

    if (step === 'verify-code') {
      return (
        <form className="space-y-8 animate-fade-in relative z-10" onSubmit={handleCodeSubmit}>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-pink-600 text-white mb-6 shadow-xl shadow-purple-500/30 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
              <Mail size={32} />
            </div>
            <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">Check your inbox</h2>
            <p className="text-lg text-gray-500 dark:text-gray-400">We've sent a 6-digit verification code to your email.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="flex gap-3 justify-center my-4">
              {codeDigits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    if (el) codeInputsRef.current[index] = el;
                  }}
                  value={digit}
                  onChange={(event) => handleDigitChange(index, event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === 'Backspace' && !digit && index > 0) {
                      codeInputsRef.current[index - 1]?.focus();
                    }
                  }}
                  inputMode="numeric"
                  maxLength={1}
                  className="w-12 h-16 text-center text-2xl font-bold rounded-xl bg-gray-50/50 dark:bg-slate-900/50 border-2 border-gray-200 dark:border-slate-700 outline-none focus:ring-0 focus:border-purple-500 transition-all backdrop-blur-sm text-gray-900 dark:text-white"
                  aria-label={`Verification code digit ${index + 1}`}
                />
              ))}
            </div>
            <input type="hidden" {...codeForm.register('code')} />
            {codeForm.formState.errors.code && (
              <p className="text-red-500 text-xs">{codeForm.formState.errors.code.message}</p>
            )}
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full ${canResend
                  ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'
                  : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400'
                } transition-colors`}
            >
              <Clock size={16} />
              <span className="font-mono font-bold text-sm">
                {canResend ? 'Code expired' : formatTime(timeLeft)}
              </span>
            </div>
          </div>
          {validateCodeMutation.isError && (
            <p className="text-red-500 text-xs">
              {extractErrorMessage(validateCodeMutation.error, 'Validation failed. Please check the code.')}
            </p>
          )}
          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold shadow-l shadow-purple-500/30 bg-purple-600 hover:bg-purple-700"
            isLoading={codeForm.formState.isSubmitting}
          >
            Verify Code
          </Button>
          <div className="text-center space-y-3">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Didn't receive it?{' '}
              <button
                className={`font-bold transition-colors ${canResend ? 'text-purple-600 hover:underline' : 'text-gray-400 cursor-not-allowed'
                  }`}
                type="button"
                onClick={handleResendCode}
                disabled={!canResend || sendResetMutation.isPending}
              >
                Resend Code
              </button>
            </p>
            <button
              type="button"
              onClick={resetToEmailStep}
              className="text-xs font-medium text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              Wrong email address?
            </button>
          </div>
        </form>
      );
    }

    return (
      <form className="space-y-8 animate-fade-in relative z-10" onSubmit={handleResetSubmit}>
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white mb-6 shadow-xl shadow-emerald-500/30 transform rotate-3 hover:rotate-0 transition-transform duration-300">
            <Shield size={32} />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">Secure Account</h2>
          <p className="text-lg text-gray-500 dark:text-gray-400">Create a strong password to protect your account.</p>
        </div>
        <div className="space-y-6">
          <div className="group">
            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 tracking-wide group-focus-within:text-emerald-500">
              New Password
            </label>
            <Input
              type="password"
              placeholder="Min 8 characters"
              {...resetForm.register('newPassword')}
              aria-label="New password"
            />
            {resetForm.formState.errors.newPassword && (
              <p className="text-red-500 text-xs mt-1">{resetForm.formState.errors.newPassword.message}</p>
            )}
          </div>
          <div className="group">
            <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2 tracking-wide group-focus-within:text-emerald-500">
              Confirm Password
            </label>
            <Input
              type="password"
              placeholder="••••••••"
              {...resetForm.register('confirmPassword')}
              aria-label="Confirm password"
            />
            {resetForm.formState.errors.confirmPassword && (
              <p className="text-red-500 text-xs mt-1">{resetForm.formState.errors.confirmPassword.message}</p>
            )}
          </div>
          {resetPasswordMutation.isError && (
            <p className="text-red-500 text-sm">
              {extractErrorMessage(resetPasswordMutation.error, 'Password reset failed. Please try again.')}
            </p>
          )}
          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold shadow-l shadow-emerald-500/30 bg-emerald-600 hover:bg-emerald-700"
            isLoading={resetForm.formState.isSubmitting}
          >
            Reset &amp; Login
          </Button>
        </div>
      </form>
    );
  };

  return (
    <div className="min-h-screen flex w-full bg-slate-50 dark:bg-[#0B1120] relative overflow-hidden items-center justify-center transition-all duration-500">
      {renderBackgroundShapes()}

      <div className="w-full flex items-center justify-center p-6 md:p-12 transition-all duration-500 relative z-10">
        <div className="w-full max-w-2xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl p-10 md:p-16 rounded-[2.5rem] shadow-2xl border border-white/50 dark:border-slate-700/50 ring-1 ring-gray-900/5">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
