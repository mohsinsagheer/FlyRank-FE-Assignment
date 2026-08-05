import { useParams, Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import { Card, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const idNum = parseInt((id ?? '1').replace('prod-', ''), 10) || 1;

  const product = {
    id: id ?? 'prod-1',
    name: `Premium Product ${idNum}`,
    category: ['Electronics', 'Fashion', 'Home & Living', 'Sports'][idNum % 4],
    price: (19.99 + idNum * 15).toFixed(2),
    rating: (3.5 + (idNum % 3) * 0.5).toFixed(1),
    reviewCount: idNum * 7 + 12,
    description:
      'A high-quality product carefully selected by our AI curation engine. Durable, stylish, and built to last. This is a placeholder description — real product data will be populated from the API.',
    stock: idNum % 3 === 0 ? 0 : 42,
    images: [1, 2, 3],
    tags: ['AI Pick', 'Top Rated', 'Free Shipping'],
  };

  return (
    <div className="section">
      <Container>
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <ol className="flex items-center gap-2">
            <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link to="/products" className="hover:text-foreground transition-colors">Products</Link></li>
            <li aria-hidden>/</li>
            <li className="text-foreground font-medium" aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Image gallery */}
          <div className="space-y-4">
            <div className="h-80 md:h-96 rounded-2xl bg-gradient-to-br from-primary-50 to-secondary-100 flex items-center justify-center shadow-inner">
              <span className="text-8xl">🛍️</span>
            </div>
            <div className="flex gap-3">
              {product.images.map((i) => (
                <div
                  key={i}
                  className="h-20 w-20 rounded-lg bg-gradient-to-br from-muted to-primary-50 flex items-center justify-center border border-border cursor-pointer hover:border-primary-400 transition-colors"
                >
                  <span className="text-2xl">🛍️</span>
                </div>
              ))}
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col gap-5">
            <div>
              <Badge variant="outline" className="mb-2">{product.category}</Badge>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={parseFloat(product.rating) >= star ? 'text-yellow-400' : 'text-muted'}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} · {product.reviewCount} reviews
                </span>
              </div>
              <p className="text-3xl font-bold text-foreground">${product.price}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="default">{tag}</Badge>
              ))}
            </div>

            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mt-2">
              {product.stock > 0 ? (
                <>
                  <Button size="lg" className="flex-1">Add to Cart</Button>
                  <Button size="lg" variant="outline" className="flex-1">Buy Now</Button>
                </>
              ) : (
                <Button size="lg" disabled className="flex-1">Out of Stock</Button>
              )}
            </div>

            {/* Stock indicator */}
            <Card variant="outlined" padding="sm">
              <CardContent className="flex items-center gap-3 text-sm">
                <span className={product.stock > 0 ? 'text-success' : 'text-destructive'}>
                  {product.stock > 0 ? '✓' : '✕'}
                </span>
                <span className="text-muted-foreground">
                  {product.stock > 0
                    ? `${product.stock} in stock · Free delivery`
                    : 'Currently unavailable'}
                </span>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
