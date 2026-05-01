import { useState, FormEvent } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';
import { LogIn, Mail, Lock, BookOpen } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch {
      // Error handled by provider
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setIsSubmitting(true);
    try {
      await login('demo@example.com', 'password');
      navigate(from, { replace: true });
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
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16" />
        
        <div className="relative z-10">
          <div className="flex flex-col items-center text-center mb-10">
              <div className="w-16 h-16 bg-primary text-primary-content rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
                <BookOpen size={32} />
              </div>
              <h2 className="text-3xl font-display font-extrabold tracking-tight mb-2">Welcome Back</h2>
              <p className="text-base-content/60">Log in to your SkillSphere account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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
              <label className="label">
                <a href="#" className="label-text-alt link link-hover text-primary">Forgot password?</a>
              </label>
            </div>

            <button 
              type="submit" 
              className={`btn btn-primary btn-block h-12 rounded-xl gap-2 ${isSubmitting ? 'loading' : ''}`}
            >
              {!isSubmitting && <LogIn size={20} />} Log In
            </button>
          </form>

          <div className="divider text-xs text-base-content/30 uppercase tracking-widest my-8">OR</div>

          <div className="space-y-4">
            <button onClick={handleDemoLogin} className="btn btn-outline btn-block h-12 rounded-xl group hover:border-primary border-base-content/10">
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5 mr-2 grayscale group-hover:grayscale-0 transition-all" alt="Google" />
              Continue with Google
            </button>
            <p className="text-center text-sm text-base-content/60">
              Don't have an account? <Link to="/register" className="text-primary font-bold hover:underline">Register</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
