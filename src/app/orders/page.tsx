import Container from '@/components/ui/Container';
import { Card, CardContent } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Link } from 'react-router-dom';

const MOCK_ORDERS = [
  { id: 'ORD-2026-881', date: '2026-07-28', status: 'Delivered', items: 3, total: 179.97 },
  { id: 'ORD-2026-742', date: '2026-07-14', status: 'Shipped', items: 1, total: 49.99 },
  { id: 'ORD-2026-519', date: '2026-06-30', status: 'Delivered', items: 2, total: 89.98 },
];

export default function OrdersPage() {
  return (
    <div className="section">
      <Container size="md">
        <h1 className="text-3xl font-bold text-foreground mb-8">Order History</h1>

        <div className="space-y-4">
          {MOCK_ORDERS.map((order) => (
            <Card key={order.id} variant="outlined">
              <CardContent className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-semibold text-foreground text-base">{order.id}</span>
                    <Badge variant={order.status === 'Delivered' ? 'success' : 'default'}>
                      {order.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Placed on {order.date} · {order.items} item(s)
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6">
                  <span className="text-lg font-bold text-foreground">${order.total.toFixed(2)}</span>
                  <Link to={`/orders/${order.id}`}>
                    <Button variant="outline" size="sm">View details</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
}
