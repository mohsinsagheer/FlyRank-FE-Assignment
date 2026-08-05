import { Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import { Card, CardContent, CardTitle, CardDescription } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';

const FEATURES = [
  {
    icon: '🤖',
    title: 'AI Recommendations',
    description: 'Our AI learns your style and surfaces products you will actually love.',
  },
  {
    icon: '⚡',
    title: 'Instant Search',
    description: 'Find exactly what you need in milliseconds with semantic, intent-aware search.',
  },
  {
    icon: '🔒',
    title: 'Secure Checkout',
    description: 'End-to-end encrypted payments with one-click re-order capability.',
  },
  {
    icon: '📦',
    title: 'Smart Tracking',
    description: 'Real-time delivery updates and AI-powered ETAs every step of the way.',
  },
];

const CATEGORIES = [
  { name: 'Electronics', emoji: '💻', count: 240 },
  { name: 'Fashion', emoji: '👗', count: 520 },
  { name: 'Home & Living', emoji: '🏡', count: 310 },
  { name: 'Sports', emoji: '⚽', count: 180 },
  { name: 'Beauty', emoji: '💄', count: 290 },
  { name: 'Books', emoji: '📚', count: 410 },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-gradient text-white">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-72 w-72 rounded-full bg-secondary-500/30 blur-3xl" />
        </div>

        <Container className="relative py-24 md:py-36">
          <div className="max-w-2xl mx-auto text-center">
            <Badge
              variant="outline"
              className="mb-6 border-white/30 text-white/90 bg-white/10 backdrop-blur-sm"
            >
              ✨ AI-Powered Shopping — React + Vite
            </Badge>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-balance leading-tight">
              Shop Smarter with{' '}
              <span className="underline decoration-secondary-300 decoration-4 underline-offset-4">
                AI
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/80 mb-10 text-pretty leading-relaxed">
              Personalised recommendations, instant semantic search, and seamless checkout —
              all powered by cutting-edge artificial intelligence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/products">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary-700 font-semibold w-full sm:w-auto"
                >
                  Browse Products
                </Button>
              </Link>
              <Link to="/auth/register">
                <Button
                  size="lg"
                  className="bg-white text-primary-700 hover:bg-white/90 shadow-xl font-semibold w-full sm:w-auto"
                >
                  Get started free
                </Button>
              </Link>
            </div>

            <p className="mt-6 text-sm text-white/60">
              No credit card required · Cancel anytime
            </p>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="section bg-white" aria-labelledby="features-heading">
        <Container>
          <div className="text-center mb-14">
            <h2 id="features-heading" className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why choose{' '}
              <span className="gradient-text">ShopAI</span>?
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
              We combine the best of modern e-commerce with state-of-the-art AI to create an
              unmatched shopping experience.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat) => (
              <Card key={feat.title} hover className="text-center animate-fade-in">
                <CardContent>
                  <div className="text-4xl mb-4">{feat.icon}</div>
                  <CardTitle className="text-base mb-2">{feat.title}</CardTitle>
                  <CardDescription>{feat.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section className="section bg-muted/50" aria-labelledby="categories-heading">
        <Container>
          <div className="text-center mb-14">
            <h2 id="categories-heading" className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Shop by Category
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore our curated collections, powered by AI-driven curation.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                to={`/products?cat=${cat.name.toLowerCase()}`}
                className="no-underline group"
              >
                <Card
                  hover
                  padding="sm"
                  className="text-center group-hover:border-primary-300 transition-colors"
                >
                  <CardContent>
                    <div className="text-3xl mb-2">{cat.emoji}</div>
                    <p className="text-sm font-semibold text-foreground group-hover:text-primary-600 transition-colors">
                      {cat.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{cat.count} items</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <section className="section bg-white" aria-labelledby="cta-heading">
        <Container size="lg">
          <div className="rounded-3xl bg-hero-gradient p-10 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-white/10 blur-3xl translate-x-1/2 -translate-y-1/2" />
            </div>
            <h2 id="cta-heading" className="relative text-3xl md:text-4xl font-bold mb-4">
              Ready to experience AI shopping?
            </h2>
            <p className="relative text-white/80 text-lg mb-8 max-w-xl mx-auto">
              Join thousands of shoppers already using ShopAI to find exactly what they love.
            </p>
            <Link to="/auth/register">
              <Button
                size="lg"
                className="relative bg-white text-primary-700 hover:bg-white/90 shadow-xl font-bold"
              >
                Create free account →
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
