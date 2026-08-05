import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center gap-6">
      <div className="relative">
        <p className="text-[120px] md:text-[180px] font-black text-primary-100 leading-none select-none" aria-hidden>
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl md:text-6xl">🔍</span>
        </div>
      </div>

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
          Page not found
        </h1>
        <p className="text-muted-foreground max-w-md text-pretty">
          We couldn't find the page you were looking for.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="inline-flex items-center justify-center h-10 px-5 rounded-lg bg-primary-600 text-white text-sm font-semibold hover:bg-primary-700 transition-colors shadow-sm no-underline"
        >
          ← Go home
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center justify-center h-10 px-5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors no-underline"
        >
          Browse Products
        </Link>
      </div>
    </div>
  );
}
