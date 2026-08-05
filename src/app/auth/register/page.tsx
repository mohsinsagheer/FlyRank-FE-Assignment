import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import { Card, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setError('Registration placeholder (Phase 3).');
  }

  return (
    <div className="section flex items-center justify-center min-h-[70vh]">
      <Container size="sm">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold no-underline text-foreground hover:text-primary-600 mb-6">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-hero-gradient text-white font-black">S</span>
            <span className="gradient-text">ShopAI</span>
          </Link>
          <h1 className="text-2xl font-bold text-foreground">Create account</h1>
          <p className="text-muted-foreground mt-1.5">Get started with ShopAI today</p>
        </div>

        <Card className="shadow-lg">
          <CardContent>
            {error && (
              <div role="alert" className="mb-5 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700 flex items-start gap-2">
                <span aria-hidden>⚠️</span>
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              <div>
                <label htmlFor="reg-name" className="block text-sm font-medium text-foreground mb-1.5">
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  placeholder="Jane Doe"
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                />
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-sm font-medium text-foreground mb-1.5">
                  Email address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                />
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-sm font-medium text-foreground mb-1.5">
                  Password
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                />
              </div>

              <Button type="submit" size="lg" className="w-full mt-1" loading={loading}>
                {loading ? 'Creating account…' : 'Create account'}
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Already have an account?{' '}
              <Link to="/auth/login" className="text-primary-600 hover:text-primary-700 font-medium no-underline">
                Sign in
              </Link>
            </p>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
