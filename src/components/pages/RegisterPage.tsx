import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

export function RegisterPage() {
  const { register, setCurrentPage } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }

    if (password.length < 6) {
      alert('A senha deve ter pelo menos 6 caracteres!');
      return;
    }

    register(name, email, password);
  };

  return (
    <main className="container max-w-md mx-auto px-4 py-12 min-h-[calc(100vh-140px)] flex items-center">
      <Card className="w-full">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl text-center text-[#002244]">
            Criar Conta
          </CardTitle>
          <CardDescription className="text-center">
            Cadastre-se e ganhe 10% de desconto na primeira compra!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome Completo</Label>
              <Input
                id="name"
                type="text"
                placeholder="Seu nome completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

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
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar Senha</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Digite a senha novamente"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#b8002d] hover:bg-[#e0003f] text-white h-12 text-lg"
            >
              Criar Conta
            </Button>
          </form>

          <div className="mt-4 text-center text-sm text-gray-600">
            Ao criar uma conta, você concorda com nossos{' '}
            <button className="text-[#b8002d] hover:underline">
              Termos de Uso
            </button>{' '}
            e{' '}
            <button className="text-[#b8002d] hover:underline">
              Política de Privacidade
            </button>
          </div>

          <Separator className="my-6" />

          <div className="text-center">
            <p className="text-gray-600 mb-4">Já tem uma conta?</p>
            <Button
              variant="outline"
              onClick={() => setCurrentPage('login')}
              className="w-full"
            >
              Fazer Login
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
