/**
 * Logo Exporter Component
 * Permite visualizar e exportar a logo em diferentes formatos
 */

import { Logo, AppIcon } from './Logo';
import { Download } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export function LogoExporter() {
  // Simula download (em produção, geraria arquivo real)
  const handleDownload = (format: string, variant: string, size: string) => {
    console.log(`Downloading: ${variant}-${size}.${format}`);
    alert(`Download iniciado: logo-${variant}-${size}.${format}\n\nEm produção, isso geraria o arquivo real.`);
  };

  const sizes = [
    { name: 'Small', value: 'sm', pixels: '32px' },
    { name: 'Medium', value: 'md', pixels: '40px' },
    { name: 'Large', value: 'lg', pixels: '48px' },
    { name: 'Extra Large', value: 'xl', pixels: '64px' },
  ];

  const variants = [
    { name: 'Full Logo', value: 'full', description: 'Ícone + Texto' },
    { name: 'Icon Only', value: 'icon', description: 'Apenas ícone' },
    { name: 'Text Only', value: 'text', description: 'Apenas texto' },
  ];

  const formats = [
    { name: 'SVG', extension: 'svg', description: 'Vetor escalável', recommended: true },
    { name: 'PNG', extension: 'png', description: 'Imagem com transparência', recommended: true },
    { name: 'WebP', extension: 'webp', description: 'Web moderno' },
    { name: 'JPG', extension: 'jpg', description: 'Sem transparência' },
    { name: 'PDF', extension: 'pdf', description: 'Documentos' },
    { name: 'EPS', extension: 'eps', description: 'Impressão profissional' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl mb-4 text-[#002244]">
            Logo Exporter
          </h1>
          <p className="text-xl text-gray-600">
            Visualize e exporte a logo em diferentes formatos e tamanhos
          </p>
        </div>

        <Tabs defaultValue="preview" className="space-y-8">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
            <TabsTrigger value="specs">Specs</TabsTrigger>
          </TabsList>

          {/* Preview Tab */}
          <TabsContent value="preview">
            <div className="grid gap-8">
              {variants.map((variant) => (
                <Card key={variant.value}>
                  <CardHeader>
                    <CardTitle>{variant.name}</CardTitle>
                    <CardDescription>{variant.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {sizes.map((size) => (
                        <div key={size.value} className="space-y-4">
                          <div className="bg-white border-2 border-gray-200 rounded-xl p-6 flex items-center justify-center min-h-[120px]">
                            <Logo 
                              variant={variant.value as any} 
                              size={size.value as any} 
                            />
                          </div>
                          <div className="text-center">
                            <p className="text-sm text-gray-700">{size.name}</p>
                            <p className="text-xs text-gray-500">{size.pixels}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Export Tab */}
          <TabsContent value="export">
            <div className="space-y-8">
              {/* Quick Export - Recommended */}
              <Card className="bg-gradient-to-br from-[#002244] to-[#003366] text-white">
                <CardHeader>
                  <CardTitle>⭐ Quick Export - Pacote Recomendado</CardTitle>
                  <CardDescription className="text-gray-300">
                    Baixe todos os formatos essenciais de uma vez
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    <li>✅ Logo completa SVG + PNG</li>
                    <li>✅ Favicon SVG + ICO</li>
                    <li>✅ App icons (iOS + Android)</li>
                    <li>✅ Social media (OG + Twitter)</li>
                    <li>✅ Guia de uso (PDF)</li>
                  </ul>
                  <Button 
                    onClick={() => handleDownload('zip', 'complete-package', 'all')}
                    className="bg-[#b8002d] hover:bg-[#e0003f] w-full"
                  >
                    <Download className="mr-2" size={18} />
                    Download Pacote Completo (ZIP)
                  </Button>
                </CardContent>
              </Card>

              {/* Individual Exports */}
              <Card>
                <CardHeader>
                  <CardTitle>Export Individual</CardTitle>
                  <CardDescription>
                    Escolha formato, variante e tamanho específicos
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {formats.map((format) => (
                      <div key={format.extension} className="border-b pb-6 last:border-0">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg flex items-center gap-2">
                              {format.name}
                              {format.recommended && (
                                <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                  Recomendado
                                </span>
                              )}
                            </h3>
                            <p className="text-sm text-gray-600">{format.description}</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {variants.map((variant) => (
                            <Button
                              key={variant.value}
                              variant="outline"
                              size="sm"
                              onClick={() => handleDownload(format.extension, variant.value, 'default')}
                            >
                              <Download className="mr-2" size={14} />
                              {variant.name}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* App Icons */}
              <Card>
                <CardHeader>
                  <CardTitle>App Icons & Favicons</CardTitle>
                  <CardDescription>
                    Pacotes otimizados para cada plataforma
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-3 gap-4">
                  <Button
                    variant="outline"
                    onClick={() => handleDownload('zip', 'ios-icons', 'all')}
                    className="h-auto py-4 flex-col gap-2"
                  >
                    <Download size={24} />
                    <div>
                      <div>iOS Icons</div>
                      <div className="text-xs text-gray-500">AppIcon.appiconset</div>
                    </div>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => handleDownload('zip', 'android-icons', 'all')}
                    className="h-auto py-4 flex-col gap-2"
                  >
                    <Download size={24} />
                    <div>
                      <div>Android Icons</div>
                      <div className="text-xs text-gray-500">mipmap-*/ic_launcher</div>
                    </div>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => handleDownload('zip', 'web-icons', 'all')}
                    className="h-auto py-4 flex-col gap-2"
                  >
                    <Download size={24} />
                    <div>
                      <div>Web Favicons</div>
                      <div className="text-xs text-gray-500">Pacote completo</div>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Specs Tab */}
          <TabsContent value="specs">
            <div className="grid gap-6">
              {/* Colors */}
              <Card>
                <CardHeader>
                  <CardTitle>Cores Oficiais</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="bg-[#002244] h-32 rounded-xl mb-4" />
                      <h3 className="font-semibold mb-2">Azul Marinho (Primária)</h3>
                      <div className="space-y-1 text-sm">
                        <p><strong>Hex:</strong> #002244</p>
                        <p><strong>RGB:</strong> 0, 34, 68</p>
                        <p><strong>CMYK:</strong> 100, 82, 38, 56</p>
                      </div>
                    </div>

                    <div>
                      <div className="bg-[#b8002d] h-32 rounded-xl mb-4" />
                      <h3 className="font-semibold mb-2">Vermelho Vinho (Secundária)</h3>
                      <div className="space-y-1 text-sm">
                        <p><strong>Hex:</strong> #b8002d</p>
                        <p><strong>RGB:</strong> 184, 0, 45</p>
                        <p><strong>CMYK:</strong> 15, 100, 88, 10</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Dimensions */}
              <Card>
                <CardHeader>
                  <CardTitle>Dimensões e Proporções</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Logo Completa</h3>
                      <p className="text-sm text-gray-600">
                        Proporção: 3.75:1 (largura:altura)
                      </p>
                      <p className="text-sm text-gray-600">
                        Tamanho padrão: 180×48px
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Ícone Quadrado</h3>
                      <p className="text-sm text-gray-600">
                        Proporção: 1:1 (quadrado)
                      </p>
                      <p className="text-sm text-gray-600">
                        Tamanhos: 16, 32, 64, 128, 256, 512px
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Área de Proteção</h3>
                      <p className="text-sm text-gray-600">
                        Espaço mínimo: Altura da letra "C"
                      </p>
                      <p className="text-sm text-gray-600">
                        Aprox. 20% da altura total
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Usage Rules */}
              <Card>
                <CardHeader>
                  <CardTitle>Regras de Uso</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold mb-3 text-green-700">✅ Permitido</h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Usar em fundos claros ou escuros</li>
                        <li>• Escalar proporcionalmente</li>
                        <li>• Usar em preto/branco quando necessário</li>
                        <li>• Adicionar sombras sutis</li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3 text-red-700">❌ Proibido</h3>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• Alterar cores</li>
                        <li>• Distorcer proporções</li>
                        <li>• Rotacionar</li>
                        <li>• Adicionar efeitos pesados</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer Info */}
        <Card className="mt-12 bg-gray-100">
          <CardContent className="p-6">
            <div className="text-center space-y-4">
              <p className="text-sm text-gray-600">
                📚 Para mais informações, consulte o{' '}
                <a href="/BRAND_GUIDELINES.md" className="text-[#b8002d] hover:underline">
                  Guia Completo de Marca
                </a>
              </p>
              <p className="text-xs text-gray-500">
                © 2025 Compra Livre. Todos os direitos reservados.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
