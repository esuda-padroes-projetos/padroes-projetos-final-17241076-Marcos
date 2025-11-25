import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { CATEGORIES } from '../../data/products';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { Slider } from '../ui/slider';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';

export function ProductFilters() {
  const { filters, setFilters, resetFilters } = useApp();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Search */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Buscar produtos..."
              value={filters.searchQuery}
              onChange={(e) => setFilters({ searchQuery: e.target.value })}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category */}
        <div className="lg:w-48">
          <Select
            value={filters.category}
            onValueChange={(value) => setFilters({ category: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort */}
        <div className="lg:w-48">
          <Select
            value={filters.sortBy}
            onValueChange={(value: any) => setFilters({ sortBy: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Ordenar por" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Nome</SelectItem>
              <SelectItem value="price-asc">Menor preço</SelectItem>
              <SelectItem value="price-desc">Maior preço</SelectItem>
              <SelectItem value="rating">Mais avaliados</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Filters (Mobile Sheet) */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:w-auto">
              <SlidersHorizontal size={18} className="mr-2" />
              Filtros
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Filtros Avançados</SheetTitle>
              <SheetDescription>
                Refine sua busca com filtros de preço
              </SheetDescription>
            </SheetHeader>
            <div className="py-6 space-y-6">
              {/* Price Range */}
              <div className="space-y-4">
                <Label>Faixa de Preço</Label>
                <div className="space-y-3">
                  <Slider
                    min={0}
                    max={5000}
                    step={50}
                    value={[filters.minPrice, filters.maxPrice]}
                    onValueChange={([min, max]) => setFilters({ minPrice: min, maxPrice: max })}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>R$ {filters.minPrice}</span>
                    <span>R$ {filters.maxPrice}</span>
                  </div>
                </div>
              </div>

              {/* Reset Filters */}
              <Button 
                variant="outline" 
                className="w-full"
                onClick={resetFilters}
              >
                <X size={18} className="mr-2" />
                Limpar Filtros
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Desktop Price Filter */}
        <div className="hidden lg:flex lg:w-64 items-center gap-2">
          <Button 
            variant="outline"
            onClick={resetFilters}
            size="icon"
            title="Limpar filtros"
          >
            <X size={18} />
          </Button>
        </div>
      </div>
    </div>
  );
}
