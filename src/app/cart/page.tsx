import Container from '@/components/ui/Container';
import { Card, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { Link } from 'react-router-dom';

const MOCK_CART = [
  { id: 'prod-1', name: 'Product 1', price: 19.99, qty: 2 },
  { id: 'prod-3', name: 'Product 3', price: 49.99, qty: 1 },
  { id: 'prod-7', name: 'Product 7', price: 109.99, qty: 1 },
];

export default function CartPage() {
  const subtotal = MOCK_CART.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="section">
      <Container>
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        {MOCK_CART.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-6 text-center">
            <span className="text-7xl">🛒</span>
            <div>
              <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground text-sm max-w-sm">
                Explore our catalog and find something special today.
              </p>
            </div>
            <Link to="/products">
              <Button size="lg">Browse Products</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {MOCK_CART.map((item) => (
                <Card key={item.id} variant="outlined">
                  <CardContent className="flex items-center gap-4">
                    <div className="h-20 w-20 rounded-lg bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center flex-shrink-0">
                      <span className="text-3xl">🛍️</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground text-base truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm font-bold text-foreground mt-1">
                        ${item.price.toFixed(2)}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button className="px-3 py-1 text-muted-foreground hover:bg-muted font-bold text-sm">
                          −
                        </button>
                        <span className="px-3 text-sm font-semibold">{item.qty}</span>
                        <button className="px-3 py-1 text-muted-foreground hover:bg-muted font-bold text-sm">
                          +
                        </button>
                      </div>

                      <button
                        className="text-muted-foreground hover:text-destructive transition-colors p-2"
                        aria-label="Remove item"
                      >
                        🗑️
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <Card>
                <CardContent>
                  <h2 className="text-lg font-semibold mb-6">Order Summary</h2>
                  <div className="space-y-3 text-sm mb-6">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-success font-medium">Free</span>
                    </div>
                    <div className="border-t border-border pt-3 flex justify-between font-bold text-base">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Link to="/checkout" className="no-underline">
                    <Button size="lg" className="w-full">
                      Proceed to Checkout
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </Container>
    </div>
  );
}
