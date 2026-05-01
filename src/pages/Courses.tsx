import { useState } from 'react';
import coursesData from '../data/courses.json';
import CourseCard from '../components/CourseCard';
import { Search } from 'lucide-react';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Web Development', 'UI/UX Design', 'Digital Marketing', 'Graphic Design', 'Data Science'];

  const filteredCourses = coursesData.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-16 min-h-screen">
      <div className="max-w-3xl mb-12">
        <h1 className="text-4xl font-display font-extrabold tracking-tight mb-4">Explores Our Courses</h1>
        <p className="text-base-content/60 text-lg">Browse our high-quality, professional courses designed for your career growth.</p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col lg:flex-row gap-6 mb-12">
        <div className="relative group flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search by course title..." 
            className="input input-bordered w-full pl-12 h-14 bg-base-100 focus:border-primary transition-all rounded-2xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm rounded-full px-5 transition-all ${
                selectedCategory === cat ? 'btn-primary' : 'btn-ghost bg-base-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-full bg-base-200 flex items-center justify-center mb-6 text-base-content/20">
            <Search size={40} />
          </div>
          <h3 className="text-2xl font-bold mb-2">No courses found</h3>
          <p className="text-base-content/50">Try adjusting your search or category filters.</p>
          <button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} className="btn btn-ghost text-primary mt-4">Clear All Filters</button>
        </div>
      )}
    </div>
  );
}
