import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <span className="text-8xl font-black text-gray-200 select-none">404</span>
      <h1 className="text-2xl font-bold text-gray-900 mt-4 mb-2">Page not found</h1>
      <p className="text-gray-500 mb-6">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
      <Link to="/" className="btn-primary">
        Back to home
      </Link>
    </div>
  );
}
