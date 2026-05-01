import { useState, FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';
import { UserPlus, Mail, Lock, User, Image, BookOpen } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await register(name, email, password, photoURL);
      navigate('/login');
    } catch {
      // Error handled by provider
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center container mx-auto px-4 py-20">
      <div className="w-full max-w-md bg-base-100 p-8 md:p-12 rounded-[2.5rem] border border-base-content/5 shadow-2xl relative overflow-hidden">
        {/* Decor */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -ml-16 -mt-16" />
        
        <div className="relative z-10">
          <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 bg-primary text-primary-content rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
                <BookOpen size={32} />
              </div>
              <h2 className="text-3xl font-display font-extrabold tracking-tight mb-2">Join SkillSphere</h2>
              <p className="text-base-content/60">Unlock your potential today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Full Name</span>
              </label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="input input-bordered w-full pl-12 h-12 bg-base-200/50 focus:border-primary transition-all rounded-xl"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Email Address</span>
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  className="input input-bordered w-full pl-12 h-12 bg-base-200/50 focus:border-primary transition-all rounded-xl"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Photo URL (Optional)</span>
              </label>
              <div className="relative group">
                <Image className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="url" 
                  placeholder="https://..." 
                  className="input input-bordered w-full pl-12 h-12 bg-base-200/50 focus:border-primary transition-all rounded-xl"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                />
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-bold">Password</span>
              </label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="input input-bordered w-full pl-12 h-12 bg-base-200/50 focus:border-primary transition-all rounded-xl"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className={`btn btn-primary btn-block h-12 rounded-xl mt-4 gap-2 ${isSubmitting ? 'loading' : ''}`}
            >
              {!isSubmitting && <UserPlus size={20} />} Create Account
            </button>
          </form>

          <p className="text-center text-sm text-base-content/60 mt-8">
            Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
