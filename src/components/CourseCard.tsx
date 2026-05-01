import { Link } from 'react-router-dom';
import { Star, Clock, User, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface CourseProps {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  rating: number;
  level: string;
  image: string;
  category: string;
  [key: string]: any; // Allow extra props from the data
}

export default function CourseCard({ id, title, instructor, duration, rating, level, image, category }: CourseProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-base-100 rounded-2xl overflow-hidden border border-base-content/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3">
          <span className="badge badge-primary font-medium text-[10px] uppercase tracking-wider">{category}</span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1 mb-2">
          <Star size={14} className="fill-warning text-warning" />
          <span className="text-xs font-bold">{rating.toFixed(1)}</span>
          <span className="text-xs text-base-content/40 ml-auto">{level}</span>
        </div>
        <h3 className="font-display font-bold text-lg mb-1 leading-tight group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="text-xs text-base-content/60 mb-4 flex items-center gap-1">
          <User size={12} /> {instructor}
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-base-content/5 mt-auto">
          <div className="flex items-center gap-1 text-xs text-base-content/60 font-medium">
            <Clock size={14} /> {duration}
          </div>
          <Link 
            to={`/courses/${id}`} 
            className="btn btn-ghost btn-sm text-primary group/btn items-center gap-1 hover:bg-primary/10"
          >
            Details <ArrowRight size={14} className="transition-transform group-hover/btn:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
