import { useAuth } from '../providers/AuthProvider';
import { Link } from 'react-router-dom';
import { Mail, Edit3, Calendar, GraduationCap, Award, Book } from 'lucide-react';
import { motion } from 'motion/react';

export default function MyProfile() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-base-100 rounded-[2.5rem] overflow-hidden border border-base-content/5 shadow-2xl mb-12"
        >
          <div className="h-48 bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 relative">
             <div className="absolute top-8 right-8">
               <Link to="/update-profile" className="btn btn-primary btn-sm rounded-xl gap-2 shadow-lg shadow-primary/20">
                 <Edit3 size={16} /> Edit Profile
               </Link>
             </div>
          </div>
          <div className="px-8 md:px-12 pb-12 relative">
            <div className="flex flex-col md:flex-row items-center md:items-end gap-6 -mt-16 mb-8">
               <div className="relative">
                 <img src={user.photoURL} alt={user.name} className="w-40 h-40 rounded-[2rem] border-8 border-base-100 shadow-xl object-cover" />
                 <div className="absolute -bottom-2 -right-2 bg-success text-success-content p-2 rounded-xl shadow-lg border-2 border-base-100">
                    <Award size={20} />
                 </div>
               </div>
               <div className="text-center md:text-left md:pb-2">
                 <h1 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight mb-1">{user.name}</h1>
                 <p className="flex items-center justify-center md:justify-start gap-2 text-base-content/50 font-medium">
                   <Mail size={16} /> {user.email}
                 </p>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div className="bg-base-200/50 p-6 rounded-2xl border border-base-content/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary"><Book size={18} /></div>
                    <span className="font-bold">Courses</span>
                  </div>
                  <p className="text-3xl font-display font-extrabold">12</p>
                  <p className="text-xs text-base-content/40 uppercase tracking-widest mt-1">Enrolled</p>
               </div>
               <div className="bg-base-200/50 p-6 rounded-2xl border border-base-content/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-secondary/10 text-secondary"><GraduationCap size={18} /></div>
                    <span className="font-bold">Progress</span>
                  </div>
                  <p className="text-3xl font-display font-extrabold">85%</p>
                  <p className="text-xs text-base-content/40 uppercase tracking-widest mt-1">Overall</p>
               </div>
               <div className="bg-base-200/50 p-6 rounded-2xl border border-base-content/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-accent/10 text-accent"><Calendar size={18} /></div>
                    <span className="font-bold">Member Since</span>
                  </div>
                  <p className="text-xl font-display font-extrabold pt-2">May 2026</p>
                  <p className="text-xs text-base-content/40 uppercase tracking-widest mt-1">Lifetime</p>
               </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Activity Mock */}
        <div className="space-y-6">
          <h2 className="text-2xl font-display font-bold px-4">My Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-base-100 p-8 rounded-3xl border border-base-content/5 shadow-lg">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-bold">Currently Learning</h3>
                  <Link to="/courses" className="text-xs text-primary font-bold hover:underline uppercase tracking-widest">Resume</Link>
                </div>
                <div className="space-y-6">
                   <div className="space-y-2">
                     <div className="flex justify-between text-sm font-medium">
                        <span>React 19 Mastery</span>
                        <span className="text-primary">68%</span>
                     </div>
                     <progress className="progress progress-primary w-full h-2" value="68" max="100"></progress>
                   </div>
                   <div className="space-y-2">
                     <div className="flex justify-between text-sm font-medium">
                        <span>UI/UX Design Masterclass</span>
                        <span className="text-secondary">42%</span>
                     </div>
                     <progress className="progress progress-secondary w-full h-2" value="42" max="100"></progress>
                   </div>
                </div>
             </div>

             <div className="bg-base-100 p-8 rounded-3xl border border-base-content/5 shadow-lg flex flex-col justify-center items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-warning/10 text-warning flex items-center justify-center mb-4">
                  <Award size={32} />
                </div>
                <h3 className="font-bold text-xl mb-2">Next Achievement</h3>
                <p className="text-sm text-base-content/50 max-w-xs mx-auto">
                  Complete 2 more modules in React to unlock the "Component Architect" badge!
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
