import { useParams, useNavigate } from 'react-router-dom';
import coursesData from '../data/courses.json';
import { Star, Clock, User, CheckCircle2, ChevronRight, PlayCircle } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = coursesData.find(c => c.id === id);
  const [isEnrolled, setIsEnrolled] = useState(false);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <h2 className="text-2xl font-bold">Course Not Found</h2>
        <button onClick={() => navigate('/courses')} className="btn btn-primary mt-4">Back to Courses</button>
      </div>
    );
  }

  const handleEnroll = () => {
    setIsEnrolled(true);
    toast.success('Successfully enrolled in ' + course.title);
  };

  return (
    <div className="pb-20">
      {/* Header Banner */}
      <div className="bg-neutral text-neutral-content py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="badge badge-primary px-4 py-3 font-bold uppercase tracking-wider">{course.category}</span>
                  <div className="flex items-center gap-1 text-warning">
                    <Star size={16} className="fill-current" />
                    <span className="font-bold">{course.rating}</span>
                  </div>
                </div>
                <h1 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight leading-tight">
                  {course.title}
                </h1>
                <p className="text-neutral-content/70 text-lg leading-relaxed max-w-2xl">
                  {course.description}
                </p>
                <div className="flex flex-wrap gap-6 text-sm">
                  <div className="flex items-center gap-2"><User size={18} className="text-primary" /> Instructor: <span className="font-bold">{course.instructor}</span></div>
                  <div className="flex items-center gap-2"><Clock size={18} className="text-primary" /> Duration: <span className="font-bold">{course.duration}</span></div>
                  <div className="flex items-center gap-2"><CheckCircle2 size={18} className="text-primary" /> Level: <span className="font-bold">{course.level}</span></div>
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/20 blur-3xl opacity-50 transition duration-500 group-hover:opacity-75"></div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 aspect-video">
                  <img src={course.image} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <button className="w-20 h-20 rounded-full bg-primary text-primary-content flex items-center justify-center shadow-lg transition transform hover:scale-110 active:scale-95">
                      <PlayCircle size={40} />
                    </button>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 -mt-12 md:-mt-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Curriculum & Details */}
          <div className="lg:col-span-2 space-y-12 bg-base-100 p-8 md:p-12 rounded-[2.5rem] border border-base-content/5 shadow-xl">
             <div>
                <h2 className="text-2xl font-bold mb-6">Course Overview</h2>
                <p className="text-base-content/70 leading-relaxed">
                  Join {course.instructor} in this comprehensive {course.duration} journey. Whether you are a beginner or looking to sharpen your professional skills, this course offers actionable insights and hands-on projects designed to prepare you for industry challenges.
                </p>
             </div>

             <div>
                <h2 className="text-2xl font-bold mb-6">What You'll Learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {course.curriculum.map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start bg-base-200/50 p-4 rounded-xl">
                      <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-content shrink-0">
                        <CheckCircle2 size={14} />
                      </div>
                      <span className="text-sm font-medium">{item}</span>
                    </div>
                  ))}
                </div>
             </div>

             <div>
               <h2 className="text-2xl font-bold mb-6">Full Curriculum</h2>
               <div className="join join-vertical w-full bg-base-200">
                  {[1, 2, 3, 4].map((section) => (
                    <div key={section} className="collapse collapse-arrow join-item border border-base-content/5">
                      <input type="radio" name="my-accordion-4" defaultChecked={section === 1} /> 
                      <div className="collapse-title font-bold flex items-center gap-4">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-base-300 text-xs text-base-content/50 font-mono italic">0{section}</span>
                        Section {section}: Mastering Core Concepts
                      </div>
                      <div className="collapse-content space-y-3 pt-2"> 
                         <div className="flex items-center justify-between p-3 rounded-lg hover:bg-base-300 transition-colors cursor-pointer group">
                           <div className="flex items-center gap-3">
                             <PlayCircle size={18} className="text-primary" />
                             <span className="text-sm">Introduction & Workflow Setup</span>
                           </div>
                           <span className="text-xs text-base-content/50">12:45</span>
                         </div>
                         <div className="flex items-center justify-between p-3 rounded-lg hover:bg-base-300 transition-colors cursor-pointer group">
                           <div className="flex items-center gap-3">
                             <PlayCircle size={18} className="text-primary" />
                             <span className="text-sm">Deep Dive into Theory</span>
                           </div>
                           <span className="text-xs text-base-content/50">24:12</span>
                         </div>
                      </div>
                    </div>
                  ))}
               </div>
             </div>
          </div>

          {/* Right: Actions Sidebar */}
          <div className="h-fit sticky top-28">
            <div className="bg-base-100 p-8 rounded-[2rem] border border-base-content/5 shadow-xl space-y-6">
                <div className="text-4xl font-display font-extrabold">$129.99</div>
                <div className="space-y-3">
                  {isEnrolled ? (
                    <button className="btn btn-success btn-block h-14 rounded-2xl gap-2 cursor-default">
                      <CheckCircle2 size={20} /> Already Enrolled
                    </button>
                  ) : (
                    <button onClick={handleEnroll} className="btn btn-primary btn-block h-14 rounded-2xl group">
                      Enroll Instantly <ChevronRight size={20} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  )}
                  <button className="btn btn-outline btn-block h-14 rounded-2xl">Add to Wishlist</button>
                </div>
                <div className="divider opacity-10"></div>
                <div className="space-y-4">
                   <p className="text-sm font-bold uppercase tracking-wider text-base-content/40">This course includes:</p>
                   <ul className="space-y-3">
                      <li className="flex items-center gap-3 text-sm"><PlayCircle size={16} className="text-primary" /> lifetime video access</li>
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 size={16} className="text-primary" /> Full lifetime access</li>
                      <li className="flex items-center gap-3 text-sm"><CheckCircle2 size={16} className="text-primary" /> 24-hour support</li>
                      <li className="flex items-center gap-3 text-sm"><User size={16} className="text-primary" /> Access on mobile and TV</li>
                      <li className="flex items-center gap-3 text-sm"><Star size={16} className="text-primary" /> Certificate of completion</li>
                   </ul>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
