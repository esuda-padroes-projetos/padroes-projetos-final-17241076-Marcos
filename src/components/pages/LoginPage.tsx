import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

export function LoginPage() {
  const { login, setCurrentPage } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
  };

  return (
    <main className="container max-w-md mx-auto px-4 py-12 min-h-[calc(100vh-140px)] flex items-center">
      <Card className="w-full">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl text-center text-[#002244]">
            Bem-vindo de volta
          </CardTitle>
          <CardDescription className="text-center">
            Entre com sua conta para continuar comprando
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Senha</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#b8002d] hover:bg-[#e0003f] text-white h-12 text-lg"
            >
              Entrar
            </Button>
          </form>

          <div className="mt-4 text-center">
            <button className="text-sm text-[#b8002d] hover:underline">
              Esqueceu sua senha?
            </button>
          </div>

          <Separator className="my-6" />

          <div className="text-center">
            <p className="text-gray-600 mb-4">Não tem uma conta?</p>
            <Button
              variant="outline"
              onClick={() => setCurrentPage('cadastro')}
              className="w-full"
            >
              Criar Conta Grátis
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
