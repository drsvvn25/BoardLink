import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon } from '../components/ui/Icons';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-sm"
      >
        <div className="relative mb-6 select-none">
          <span className="text-[9rem] font-black text-surface-100 leading-none block">404</span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-5xl animate-float">🤖</div>
          </div>
        </div>
        <h1 className="text-2xl font-black text-surface-900 mb-2">Page not found</h1>
        <p className="text-surface-500 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button onClick={() => navigate(-1)} className="btn-ghost gap-2">
            <ArrowLeftIcon className="w-4 h-4" /> Go back
          </button>
          <Link to="/" className="btn-primary">Back to home</Link>
        </div>
      </motion.div>
    </div>
  );
}
