import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { Rocket, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function Hero() {
  const slides = [
    {
      title: "Upgrade Your Skills Today 🚀",
      subtitle: "Learn from Industry Experts",
      description: "Join 100,000+ students mastering software development, data science, and design through hands-on projects.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2000&auto=format&fit=crop",
      color: "from-blue-600/20"
    },
    {
      title: "Design the Future of Tech 🎨",
      subtitle: "UI/UX Mastery Awaits",
      description: "Master industry-standard tools like Figma and Adobe Creative Cloud with guidance from top creative directors.",
      image: "https://img.freepik.com/premium-vector/flat-isometric-illustration-web-developer-working-computer-setup_1272652-317.jpg?semt=ais_hybrid&w=740&q=80",
      color: "from-purple-600/20"
    }
  ];

  return (
    <div className="relative overflow-hidden">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={false}
        modules={[Autoplay, Pagination, Navigation]}
        className="h-[500px] md:h-[600px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full h-full">
              <img src={slide.image} className="absolute inset-0 w-full h-full object-cover" alt={slide.title} />
              <div className={`absolute inset-0 bg-gradient-to-r ${slide.color} to-base-100/90 flex items-center`}>
                <div className="container mx-auto px-4 md:px-8">
                  <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
                    <div className="flex items-center gap-2 text-primary font-bold tracking-widest text-xs uppercase">
                      <Zap size={14} /> {slide.subtitle}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-lg text-base-content/70 max-w-lg">
                      {slide.description}
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                      <Link to="/courses" className="btn btn-primary px-8 h-12 shadow-lg shadow-primary/25">
                        Browse Courses <ArrowRight size={18} />
                      </Link>
                      <button className="btn btn-outline border-base-content/20 hover:border-primary px-8 h-12">
                         Learn More
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Stats Floating Banner */}
      <div className="container mx-auto px-4 -mt-12 relative z-10 hidden md:block">
        <div className="bg-base-100 rounded-3xl p-8 shadow-2xl border border-base-content/5 grid grid-cols-3 divide-x divide-base-content/10">
          <div className="flex items-center justify-center gap-4 px-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary"><Rocket /></div>
            <div>
              <p className="text-2xl font-bold">120+</p>
              <p className="text-xs text-base-content/60 font-medium">Expert Courses</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <div className="p-3 rounded-2xl bg-secondary/10 text-secondary"><ShieldCheck /></div>
            <div>
              <p className="text-2xl font-bold">50k+</p>
              <p className="text-xs text-base-content/60 font-medium">Graduated Students</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-4 px-4">
            <div className="p-3 rounded-2xl bg-accent/10 text-accent"><Zap /></div>
            <div>
              <p className="text-2xl font-bold">4.9/5</p>
              <p className="text-xs text-base-content/60 font-medium">Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
