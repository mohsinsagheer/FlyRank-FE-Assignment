import { useParams, Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="section">
      <Container size="md">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted-foreground">
          <ol className="flex items-center gap-2">
            <li><Link to="/" className="hover:text-foreground transition-colors no-underline">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link to="/orders" className="hover:text-foreground transition-colors no-underline">Orders</Link></li>
            <li aria-hidden>/</li>
            <li className="text-foreground font-medium" aria-current="page">{id}</li>
          </ol>
        </nav>

        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Order {id}</h1>
            <p className="text-muted-foreground text-sm mt-1">Placed on July 28, 2026</p>
          </div>
          <Badge variant="success">Delivered</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-semibold text-foreground mb-2">Items</h2>
            {[1, 2, 3].map((i) => (
              <Card key={i} variant="outlined">
                <CardContent className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-lg bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🛍️</span>
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-sm mb-0.5">Product {i}</CardTitle>
                    <CardDescription className="text-xs">Qty: 1</CardDescription>
                  </div>
                  <p className="font-bold">${(19.99 * i).toFixed(2)}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Summary */}
          <div className="space-y-4">
            <Card>
              <CardContent>
                <h2 className="font-semibold text-foreground mb-4">Summary</h2>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>$179.97</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-success">Free</span>
                  </div>
                  <div className="border-t border-border pt-2 flex justify-between font-bold">
                    <span>Total</span>
                    <span>$179.97</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Link to="/products">
              <Button variant="outline" size="sm" className="w-full">Order Again</Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
