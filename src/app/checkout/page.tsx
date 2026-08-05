'use client';

import { useState } from 'react';
import Container from '@/components/ui/Container';
import { Card, CardContent, CardTitle } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const STEPS = ['Shipping', 'Payment', 'Review'] as const;
type Step = (typeof STEPS)[number];

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState<Step>('Shipping');
  const stepIndex = STEPS.indexOf(currentStep);

  return (
    <div className="section">
      <Container size="md">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        {/* Stepper */}
        <div className="flex items-center mb-10">
          {STEPS.map((step, idx) => (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-2">
                <div
                  className={[
                    'h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all',
                    idx < stepIndex
                      ? 'bg-success border-success text-white'
                      : idx === stepIndex
                        ? 'bg-primary-600 border-primary-600 text-white shadow-glow-primary'
                        : 'bg-white border-border text-muted-foreground',
                  ].join(' ')}
                >
                  {idx < stepIndex ? '✓' : idx + 1}
                </div>
                <span
                  className={[
                    'hidden sm:block text-sm font-medium',
                    idx === stepIndex ? 'text-foreground' : 'text-muted-foreground',
                  ].join(' ')}
                >
                  {step}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <div
                  className={[
                    'flex-1 h-0.5 mx-4 transition-all',
                    idx < stepIndex ? 'bg-success' : 'bg-border',
                  ].join(' ')}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step panels */}
        <Card>
          <CardContent>
            {currentStep === 'Shipping' && (
              <div className="animate-fade-in">
                <CardTitle className="mb-6">Shipping Address</CardTitle>
                <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); setCurrentStep('Payment'); }}>
                  {[
                    { id: 'first-name', label: 'First Name', type: 'text', colSpan: 1 },
                    { id: 'last-name', label: 'Last Name', type: 'text', colSpan: 1 },
                    { id: 'email', label: 'Email', type: 'email', colSpan: 2 },
                    { id: 'address', label: 'Address', type: 'text', colSpan: 2 },
                    { id: 'city', label: 'City', type: 'text', colSpan: 1 },
                    { id: 'zip', label: 'ZIP / Postal', type: 'text', colSpan: 1 },
                  ].map(({ id, label, type, colSpan }) => (
                    <div key={id} className={colSpan === 2 ? 'sm:col-span-2' : ''}>
                      <label htmlFor={id} className="block text-sm font-medium text-foreground mb-1.5">
                        {label}
                      </label>
                      <input
                        id={id}
                        type={type}
                        className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
                        required
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2 flex justify-end">
                    <Button type="submit" size="lg">Continue to Payment →</Button>
                  </div>
                </form>
              </div>
            )}

            {currentStep === 'Payment' && (
              <div className="animate-fade-in">
                <CardTitle className="mb-6">Payment Details</CardTitle>
                <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); setCurrentStep('Review'); }}>
                  <div>
                    <label htmlFor="card-number" className="block text-sm font-medium text-foreground mb-1.5">
                      Card Number
                    </label>
                    <input
                      id="card-number"
                      type="text"
                      placeholder="•••• •••• •••• ••••"
                      className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="expiry" className="block text-sm font-medium text-foreground mb-1.5">
                        Expiry
                      </label>
                      <input id="expiry" type="text" placeholder="MM / YY"
                        className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition" />
                    </div>
                    <div>
                      <label htmlFor="cvv" className="block text-sm font-medium text-foreground mb-1.5">CVV</label>
                      <input id="cvv" type="text" placeholder="•••"
                        className="w-full h-10 px-3 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition" />
                    </div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <Button type="button" variant="ghost" onClick={() => setCurrentStep('Shipping')}>← Back</Button>
                    <Button type="submit" size="lg">Review Order →</Button>
                  </div>
                </form>
              </div>
            )}

            {currentStep === 'Review' && (
              <div className="animate-fade-in text-center py-8">
                <div className="text-6xl mb-4">✅</div>
                <CardTitle className="mb-3">Review your order</CardTitle>
                <p className="text-muted-foreground mb-8">
                  Everything looks good! Click Place Order to complete your purchase.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button variant="ghost" onClick={() => setCurrentStep('Payment')}>← Edit Payment</Button>
                  <Button size="lg">Place Order</Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
