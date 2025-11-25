import { Package, Truck, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function OrderHistory() {
  const { orders, user, setCurrentPage } = useApp();

  if (!user) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-12">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-xl text-gray-600 mb-4">Faça login para ver seus pedidos</p>
            <Button onClick={() => setCurrentPage('login')}>
              Fazer Login
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="text-yellow-500" size={20} />;
      case 'processing':
        return <Package className="text-blue-500" size={20} />;
      case 'shipped':
        return <Truck className="text-purple-500" size={20} />;
      case 'delivered':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'cancelled':
        return <XCircle className="text-red-500" size={20} />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: 'Pendente',
      processing: 'Processando',
      shipped: 'Enviado',
      delivered: 'Entregue',
      cancelled: 'Cancelado'
    };
    return statusMap[status] || status;
  };

  const getStatusColor = (status: string) => {
    const colorMap: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      processing: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colorMap[status] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <main className="min-h-[calc(100vh-140px)] bg-[#f8f9fb]">
      <div className="container max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl mb-8 text-[#002244]">Meus Pedidos</h1>

        {orders.length === 0 ? (
          <Card>
            <CardContent className="py-20 text-center">
              <Package size={64} className="mx-auto mb-4 text-gray-300" />
              <p className="text-xl text-gray-600 mb-4">Você ainda não fez nenhum pedido</p>
              <Button onClick={() => setCurrentPage('products')}>
                Começar a Comprar
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="overflow-hidden">
                <CardHeader className="bg-[#f8f9fb]">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        Pedido #{order.id}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        Realizado em {formatDate(order.createdAt)}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={getStatusColor(order.status)}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(order.status)}
                          {getStatusText(order.status)}
                        </span>
                      </Badge>
                      <div className="text-right">
                        <p className="text-2xl text-[#002244]">
                          R$ {order.total.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-600">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)} {order.items.length === 1 ? 'item' : 'itens'}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {order.items.map((item, idx) => (
                      <div key={`${order.id}-${item.id}`}>
                        {idx > 0 && <Separator className="my-4" />}
                        <div className="flex gap-4">
                          <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <ImageWithFallback
                              src={item.image}
                              alt={item.name}
                              className="max-w-full max-h-full object-contain p-2"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg text-[#002244] mb-1">{item.name}</h4>
                            <p className="text-sm text-gray-600">
                              Quantidade: {item.quantity}
                            </p>
                            <p className="text-lg text-[#002244] mt-1">
                              R$ {(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6" />

                  {/* Order Actions */}
                  <div className="flex flex-wrap gap-3">
                    <Button variant="outline" size="sm">
                      Ver Detalhes
                    </Button>
                    {order.status === 'delivered' && (
                      <Button variant="outline" size="sm">
                        Avaliar Produtos
                      </Button>
                    )}
                    {order.status === 'pending' && (
                      <Button variant="outline" size="sm" className="text-red-600">
                        Cancelar Pedido
                      </Button>
                    )}
                    {order.status === 'shipped' && (
                      <Button variant="outline" size="sm">
                        Rastrear Entrega
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
