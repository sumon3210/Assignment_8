import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../providers/AuthProvider';
import { User, Image, Save, ArrowLeft, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UpdateProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await updateProfile(name, photoURL);
      navigate('/my-profile');
    } catch {
      // Error handled by provider
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-20 min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-lg">
        <Link to="/my-profile" className="btn btn-ghost btn-sm gap-2 mb-8 text-base-content/50 hover:text-primary">
          <ArrowLeft size={16} /> Back to Profile
        </Link>
        <div className="bg-base-100 p-8 md:p-12 rounded-[2.5rem] border border-base-content/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -ml-16 -mt-16" />
          
          <div className="relative z-10">
            <div className="flex flex-col items-center text-center mb-10">
                <div className="w-16 h-16 bg-primary text-primary-content rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
                  <BookOpen size={32} />
                </div>
                <h2 className="text-3xl font-display font-extrabold tracking-tight mb-2">Update Information</h2>
                <p className="text-base-content/60">Keep your profile fresh and accurate</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <img src={photoURL || user.photoURL} alt="Preview" className="w-24 h-24 rounded-2xl border-4 border-base-100 shadow-xl object-cover" />
                  <div className="absolute -bottom-2 -right-2 bg-primary text-primary-content p-1.5 rounded-lg shadow-lg">
                    <Image size={16} />
                  </div>
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-bold text-xs uppercase tracking-widest text-base-content/40">Full Name</span>
                </label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors" size={20} />
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="input input-bordered w-full pl-12 h-14 bg-base-200/50 focus:border-primary transition-all rounded-2xl font-medium"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-bold text-xs uppercase tracking-widest text-base-content/40">Profile Photo URL</span>
                </label>
                <div className="relative group">
                  <Image className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors" size={20} />
                  <input 
                    type="url" 
                    placeholder="https://..." 
                    className="input input-bordered w-full pl-12 h-14 bg-base-200/50 focus:border-primary transition-all rounded-2xl font-medium"
                    required
                    value={photoURL}
                    onChange={(e) => setPhotoURL(e.target.value)}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className={`btn btn-primary btn-block h-14 rounded-2xl mt-4 gap-2 ${isSubmitting ? 'loading' : ''}`}
              >
                {!isSubmitting && <Save size={20} />} Update Profile
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
