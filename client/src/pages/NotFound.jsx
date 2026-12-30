import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeftIcon } from '../components/ui/Icons';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="max-w-sm"
      >
        <div className="mb-6 select-none">
          <span className="block text-[9rem] font-semibold leading-none tracking-tight text-surface-200">
            404
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-surface-900 mb-2">Page not found</h1>
        <p className="text-[15px] leading-relaxed text-surface-600 mb-8">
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
