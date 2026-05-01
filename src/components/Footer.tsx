import { Link } from 'react-router-dom';
import { BookOpen, Facebook, Linkedin, PhoneCall } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-200 pt-16 pb-8 border-t border-base-content/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-content">
                <BookOpen size={20} />
              </div>
              <span className="text-xl font-display font-bold tracking-tight">SkillSphere</span>
            </Link>
            <p className="text-base-content/60 text-sm leading-relaxed max-w-xs">
              Empowering learners worldwide with industry-leading courses and expert instructors. Your journey to mastery starts here.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/sumon6122" target="_blank" rel="noopener noreferrer" className="text-base-content/40 hover:text-primary transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-base-content/40 hover:text-primary transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-base-content/60">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">Courses</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Instructors</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Certifications</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold mb-6">Categories</h4>
            <ul className="space-y-4 text-sm text-base-content/60">
              <li><Link to="/courses" className="hover:text-primary transition-colors">Web Development</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">UI/UX Design</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">Data Science</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">Digital Marketing</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col justify-center">
            <p className="text-base-content/80 text-sm font-medium mb-3">Call for any inquiries.</p>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-base-300/50 text-base-content/70">
                <PhoneCall size={24} />
              </div>
              <a href="tel:01887041612" className="text-2xl font-bold tracking-tight hover:text-primary transition-all">01887041612</a>
            </div>
            <p className="text-xs text-base-content/40 font-medium">(Sat - Thu, 10:00 AM to 7:00 PM)</p>
          </div>
        </div>

        <div className="border-t border-base-content/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-base-content/50">
          <p>© {currentYear} SkillSphere. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-base-content transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-base-content transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-base-content transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
