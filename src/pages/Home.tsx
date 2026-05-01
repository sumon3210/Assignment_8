import Hero from '../components/Hero';
import CourseCard from '../components/CourseCard';
import coursesData from '../data/courses.json';
import { ArrowRight, Lightbulb, GraduationCap, Clock, MessageSquare, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Home() {
  const popularCourses = [...coursesData]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const instructors = [
    { name: "Sarah Drasner", role: "Frontend Lead", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
    { name: "Gary Simon", role: "UI Expert", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Gary" },
    { name: "Neil Patel", role: "Marketing Guru", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Neil" },
    { name: "Andrew Ng", role: "Data Scientist", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew" }
  ];

  const tips = [
    { title: "Study Schedule", icon: <Clock />, text: "Block consistent time slots everyday for learning to build memory muscle." },
    { title: "Active Recall", icon: <Lightbulb />, text: "Quiz yourself frequently instead of just re-reading notes for better retention." },
    { title: "Join Community", icon: <MessageSquare />, text: "Discuss concepts with peers to gain different perspectives and solve roadblocks." }
  ];

  return (
    <div className="space-y-24 pb-20">
      <Hero />

      {/* Popular Courses */}
      <section className="container mx-auto px-4 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div>
            <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Top Rated</span>
            <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight">Popular Courses 🔥</h2>
          </div>
          <Link to="/courses" className="btn btn-ghost text-primary items-center gap-2">
            View All Courses <ArrowRight size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularCourses.map((course) => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
      </section>

      {/* Learning Tips Section */}
      <section className="bg-base-200/50 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Learning Tips for Success</h2>
            <p className="text-base-content/60">Maximize your focus and efficiency with these research-backed study strategies.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tips.map((tip, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-base-100 p-8 rounded-3xl border border-base-content/5 shadow-sm"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                  {tip.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{tip.title}</h3>
                <p className="text-base-content/60 text-sm leading-relaxed">{tip.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Instructors */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Our Mentors</span>
          <h2 className="text-3xl font-display font-bold">Learn from Industry Leaders</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {instructors.map((instructor, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="relative mb-4 inline-block">
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <img src={instructor.avatar} alt={instructor.name} className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-base-100 shadow-xl relative z-10" />
              </div>
              <h4 className="font-bold text-lg">{instructor.name}</h4>
              <p className="text-xs text-base-content/50 uppercase tracking-widest mt-1">{instructor.role}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* New Releases Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-neutral text-neutral-content rounded-[2.5rem] p-10 md:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -mr-48 -mt-48" />
          <div className="max-w-xl relative z-10">
            <span className="badge badge-primary px-4 py-3 font-bold mb-6">NEW RELEASE</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 leading-tight">
              Blockchain Development Fundamentals
            </h2>
            <p className="text-neutral-content/70 text-lg mb-8">
              Explore the core concepts of Web3, smart contracts, and decentralized applications. Start your journey into the future of tech.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/courses" className="btn btn-primary px-8">Coming Soon</Link>
              <div className="flex items-center gap-2 text-sm font-medium">
                <GraduationCap size={20} /> 5.0 Rating
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
