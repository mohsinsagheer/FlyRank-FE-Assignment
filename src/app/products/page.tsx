import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const CATEGORIES = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Sports'];

const MOCK_PRODUCTS = Array.from({ length: 12 }, (_, i) => ({
  id: `prod-${i + 1}`,
  name: `Sample Product ${i + 1}`,
  category: CATEGORIES[(i % 4) + 1],
  price: (19.99 + i * 12.5).toFixed(2),
  rating: (4.0 + (i % 5) * 0.2).toFixed(1),
  badge: i === 0 ? 'Best Seller' : i === 2 ? 'New' : null,
}));

export default function ProductsPage() {
  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = MOCK_PRODUCTS.filter((p) => {
    const matchCat = selectedCat === 'All' || p.category === selectedCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="section">
      <Container>
        {/* Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Product Catalog
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl">
            Browse our AI-curated collection of top-rated items. Filter by category or search.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={[
                  'px-3.5 py-1.5 rounded-full text-sm font-medium transition-all',
                  selectedCat === cat
                    ? 'bg-primary-600 text-white shadow-sm'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80',
                ].join(' ')}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="w-full md:w-72">
            <input
              type="search"
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-10 px-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-4xl mb-2">🔍</p>
            <p className="text-lg font-medium">No products found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((prod) => (
              <Card key={prod.id} hover className="flex flex-col justify-between">
                <CardContent>
                  <div className="relative h-44 rounded-lg bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center mb-4">
                    <span className="text-5xl">🛍️</span>
                    {prod.badge && (
                      <Badge className="absolute top-2 right-2 bg-primary-600 text-white">
                        {prod.badge}
                      </Badge>
                    )}
                  </div>
                  <Badge variant="outline" className="mb-2 text-xs">
                    {prod.category}
                  </Badge>
                  <CardTitle className="text-base mb-1">{prod.name}</CardTitle>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-lg font-bold text-foreground">${prod.price}</p>
                    <span className="text-xs text-muted-foreground">★ {prod.rating}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link to={`/products/${prod.id}`} className="w-full no-underline">
                    <Button variant="outline" size="sm" className="w-full">
                      View details
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
