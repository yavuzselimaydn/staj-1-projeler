import { useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

import { ROUTE_PATHS } from '@/constants/routes';
import { useAppDispatch } from '@/store/hooks';
import { login } from '@/store/slices/authSlice';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const hasProcessed = useRef(false);

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const accessToken = searchParams.get('accessToken');
    const refreshToken = searchParams.get('refreshToken');
    const accessTokenExpiresAt = Number(searchParams.get('accessTokenExpiresAt') ?? 0);
    const username = searchParams.get('username') ?? 'GoogleUser';

    if (accessToken && refreshToken) {
      dispatch(
        login({
          user: { username },
          tokens: {
            accessToken,
            refreshToken,
            accessTokenExpiresAt: Number.isNaN(accessTokenExpiresAt) ? 0 : accessTokenExpiresAt,
          },
        })
      );
      navigate(ROUTE_PATHS.dashboard, { replace: true });
    } else {
      toast.error('OAuth yanıtı eksik. Lütfen tekrar deneyin.');
      navigate(ROUTE_PATHS.login, { replace: true });
    }
  }, [dispatch, navigate, searchParams]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-[#0F172A] p-4">
      <Card className="w-full max-w-md shadow-lg border-none bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
        <CardHeader className="text-center space-y-4 pb-2">
          <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
          </div>
          <CardTitle className="text-2xl font-bold">Giriş Yapılıyor</CardTitle>
          <CardDescription className="text-base">
            Google hesabınız ile bağlantı kuruluyor, lütfen bekleyin...
          </CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center pb-8">
          <div className="flex space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
            <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default OAuthCallback;
