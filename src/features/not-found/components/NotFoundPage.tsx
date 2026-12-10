import { useNavigate } from 'react-router-dom';
import logo from '@/assets/brand/JNF_Logo_Full.svg';
import { Button } from '@/components/ui';
import { COMPANY } from '@/lib/company';

export const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <main className="grid min-h-screen place-items-center bg-brand-pale p-6 text-center">
      <div>
        <img src={logo} alt={COMPANY.name} className="mx-auto mb-8 h-14 w-auto" />
        <p className="eyebrow">Error 404</p>
        <h1 className="my-3 text-3xl font-extrabold text-brand-navy">Page not found</h1>
        <p className="mb-6 text-brand-muted">The page you’re looking for doesn’t exist.</p>
        <Button onClick={() => navigate('/')}>Back to home</Button>
      </div>
    </main>
  );
};
