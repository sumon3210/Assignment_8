import { Link } from 'react-router-dom';
import { Home, Search, BookOpen } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center container mx-auto px-4 py-20 text-center">
      <div className="max-w-md">
        <div className="relative mb-12">
          <div className="text-[12rem] font-display font-black text-base-content/5 leading-none select-none">404</div>
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-24 h-24 bg-primary text-primary-content rounded-[2rem] flex items-center justify-center shadow-2xl rotate-12">
               <BookOpen size={48} />
             </div>
          </div>
        </div>
        <h1 className="text-4xl font-display font-extrabold tracking-tight mb-4">Lost in the Sphere?</h1>
        <p className="text-base-content/60 text-lg mb-10 leading-relaxed">
          The course or page you're looking for doesn't exist or has been moved to another skill-set.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
           <Link to="/" className="btn btn-primary px-8 h-12 rounded-xl gap-2">
             <Home size={18} /> Back to Home
           </Link>
           <Link to="/courses" className="btn btn-outline border-base-content/20 px-8 h-12 rounded-xl gap-2">
             <Search size={18} /> Browse Courses
           </Link>
        </div>
      </div>
    </div>
  );
}
