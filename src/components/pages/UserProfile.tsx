import { User, Mail, Calendar, Package, Heart } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';
import { Separator } from '../ui/separator';

export function UserProfile() {
  const { user, orders, wishlist, setCurrentPage } = useApp();

  if (!user) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-xl text-gray-600 mb-4">Faça login para acessar seu perfil</p>
            <Button onClick={() => setCurrentPage('login')}>
              Fazer Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#f8f9fb]">
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-4xl mb-8 text-[#002244]">Meu Perfil</h1>

        {/* Profile Card */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="bg-[#b8002d] text-white text-3xl">
                  {user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-3xl mb-2">{user.name}</CardTitle>
                <CardDescription className="flex items-center gap-2">
                  <Mail size={16} />
                  {user.email}
                </CardDescription>
                <CardDescription className="flex items-center gap-2 mt-1">
                  <Calendar size={16} />
                  Membro desde {formatDate(user.createdAt)}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-[#f8f9fb] p-4 rounded-lg text-center">
                <Package className="mx-auto mb-2 text-[#b8002d]" size={32} />
                <p className="text-2xl text-[#002244]">{orders.length}</p>
                <p className="text-sm text-gray-600">Pedidos</p>
              </div>
              <div className="bg-[#f8f9fb] p-4 rounded-lg text-center">
                <Heart className="mx-auto mb-2 text-[#b8002d]" size={32} />
                <p className="text-2xl text-[#002244]">{wishlist.length}</p>
                <p className="text-sm text-gray-600">Favoritos</p>
              </div>
              <div className="bg-[#f8f9fb] p-4 rounded-lg text-center">
                <User className="mx-auto mb-2 text-[#b8002d]" size={32} />
                <p className="text-2xl text-[#002244]">Premium</p>
                <p className="text-sm text-gray-600">Nível</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentPage('orders')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="text-[#b8002d]" />
                Meus Pedidos
              </CardTitle>
              <CardDescription>
                Acompanhe seus pedidos e histórico de compras
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentPage('wishlist')}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="text-[#b8002d]" />
                Lista de Desejos
              </CardTitle>
              <CardDescription>
                Veja seus produtos favoritos salvos
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Separator className="my-8" />

        {/* Account Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Configurações da Conta</CardTitle>
            <CardDescription>Gerencie suas informações pessoais e preferências</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button variant="outline" className="w-full justify-start">
              Editar Informações Pessoais
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Alterar Senha
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Gerenciar Endereços
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Métodos de Pagamento
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Preferências de Notificação
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
