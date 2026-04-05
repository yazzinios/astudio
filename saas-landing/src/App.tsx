import { useState } from 'react';
import {
  Sparkles,
  Zap,
  CreditCard,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Check,
  Play,
  Heart,
  MessageCircle,
  Eye,
  Instagram,
  Youtube,
  Music2
} from 'lucide-react';

// Badge Component
const Badge = ({ children, color }: { children: React.ReactNode; color: 'orange' | 'purple' | 'green' | 'yellow' }) => {
  const colors = {
    orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    green: 'bg-green-500/20 text-green-400 border-green-500/30',
    yellow: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
};

// Button Component
const Button = ({ variant = 'primary', children, className = '' }: { variant?: 'primary' | 'outline'; children: React.ReactNode; className?: string }) => {
  const variants = {
    primary: 'bg-orange-500 hover:bg-orange-600 text-white glow-orange',
    outline: 'bg-transparent hover:bg-white/5 text-white border border-white/20',
  };

  return (
    <button className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

// Step Card Component
const StepCard = ({ number, title, description, icon }: { number: string; title: string; description: string; icon: React.ReactNode }) => (
  <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all duration-300">
    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-4">
      {icon}
    </div>
    <span className="text-orange-400 text-sm font-semibold mb-2">Step {number}</span>
    <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400 text-sm">{description}</p>
  </div>
);

// Niche Selector Tab
const NicheTab = ({ title, active, onClick }: { title: string; active: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 ${
      active
        ? 'bg-white/10 text-white border border-orange-500/50'
        : 'text-gray-400 hover:text-white hover:bg-white/5'
    }`}
  >
    {title}
  </button>
);

// Video Frame Component
const VideoFrame = ({
  type,
  title,
  handle,
  views,
  likes,
  comments,
  growth
}: {
  type: 'original' | 'ai';
  title: string;
  handle: string;
  views: string;
  likes: number;
  comments: number;
  growth?: string;
}) => (
  <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10">
    {/* Phone Frame Header */}
    <div className="flex items-center justify-between px-4 py-3 bg-black/30">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
        <span className="text-sm font-medium text-white">{handle}</span>
      </div>
      {type === 'ai' && (
        <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-500/20 text-green-400 border border-green-500/30">
          AI Generated
        </span>
      )}
    </div>

    {/* Video Content Area */}
    <div className="relative aspect-[9/16] bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
          <Play className="w-8 h-8 text-white" fill="white" />
        </div>
      </div>

      {/* Video Info Overlay */}
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-white font-semibold text-sm mb-2">{title}</p>
        <div className="flex items-center gap-4 text-white text-xs">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" fill="white" /> {likes.toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle className="w-3 h-3" /> {comments.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Growth Badge for AI */}
      {growth && (
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/30">
          <span className="text-green-400 text-sm font-bold">+{growth}</span>
        </div>
      )}
    </div>

    {/* Stats Bar */}
    <div className="flex items-center justify-between px-4 py-3 bg-black/30">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1 text-gray-400 text-xs">
          <Eye className="w-3 h-3" /> {views}
        </span>
      </div>
    </div>
  </div>
);

// Main App Component
function App() {
  const [activeNiche, setActiveNiche] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const niches = ['Fitness', 'Fashion', 'Cozy Vibes', 'Food', 'Travel', 'Beauty'];

  const slides = [
    {
      original: { title: 'Morning Workout Motivation', handle: '@fitlife_guru', views: '2.1M', likes: 89400, comments: 2340 },
      ai: { title: 'Start Your Day Strong', handle: '@fitlife_guru', views: '2.1M', likes: 89400, comments: 2340, growth: '3.8%' }
    },
    {
      original: { title: 'Summer Style Guide 2024', handle: '@fashionforward', views: '1.8M', likes: 67800, comments: 1890 },
      ai: { title: 'Trendy Outfits This Season', handle: '@fashionforward', views: '1.8M', likes: 67800, comments: 1890, growth: '4.2%' }
    },
    {
      original: { title: 'Cozy Home Setup Ideas', handle: '@homeaesthetics', views: '3.2M', likes: 112000, comments: 4560 },
      ai: { title: 'Create Your Perfect Space', handle: '@homeaesthetics', views: '3.2M', likes: 112000, comments: 4560, growth: '5.1%' }
    },
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Glow Effects */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-orange-600/10 rounded-full blur-[128px]" />

        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="relative z-10">
              {/* Badge */}
              <Badge color="orange">
                <Sparkles className="w-3 h-3" />
                Faceless AI Videos
              </Badge>

              {/* Headline */}
              <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                Create Viral Videos{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                  in Seconds
                </span>
              </h1>

              {/* Subheadline */}
              <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-xl">
                Transform trending content into unique, scroll-stopping videos with our AI autopilot. No filming, no editing—just results.
              </p>

              {/* Trust Badges */}
              <div className="mt-6 flex flex-wrap gap-3">
                <Badge color="purple">
                  <Sparkles className="w-3 h-3" />
                  Powered by Sora 2
                </Badge>
                <Badge color="yellow">
                  <Zap className="w-3 h-3" />
                  Setup in 2 Mins
                </Badge>
                <Badge color="green">
                  <CreditCard className="w-3 h-3" />
                  No Credit Card
                </Badge>
              </div>

              {/* CTA Button */}
              <div className="mt-8">
                <Button className="text-lg px-8 py-4">
                  Create Free Video
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>

              {/* Social Proof */}
              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[Instagram, Youtube, Music2].map((Icon, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gray-800 border-2 border-[#0B0B0B] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-gray-400" />
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-400">
                  Trusted by <span className="text-white font-semibold">2,847+</span> creators
                </p>
              </div>

              {/* How It Works */}
              <div className="mt-16">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
                  How It Works
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StepCard
                    number="1"
                    title="Set It"
                    description="Paste any URL and pick your niche"
                    icon={<Zap className="w-6 h-6 text-white" />}
                  />
                  <StepCard
                    number="2"
                    title="Forget It"
                    description="Our AI creates unique content"
                    icon={<Sparkles className="w-6 h-6 text-white" />}
                  />
                  <StepCard
                    number="3"
                    title="Grow It"
                    description="Post and watch your account expand"
                    icon={<Check className="w-6 h-6 text-white" />}
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Interactive Demo */}
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px]" />

              <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-900/40 rounded-3xl border border-white/10 p-6 backdrop-blur-xl">
                {/* Niche Selector */}
                <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                  {niches.map((niche, i) => (
                    <NicheTab
                      key={niche}
                      title={niche}
                      active={activeNiche === i}
                      onClick={() => setActiveNiche(i)}
                    />
                  ))}
                </div>

                {/* Comparison Section */}
                <div className="mt-6">
                  {/* Labels */}
                  <div className="flex justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gray-500" />
                      <span className="text-sm text-gray-400">Trending Original</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />
                      <span className="text-sm text-orange-400">AI Recreated</span>
                    </div>
                  </div>

                  {/* Video Comparison */}
                  <div className="relative">
                    <div className="grid grid-cols-2 gap-4">
                      <VideoFrame
                        type="original"
                        title={slides[currentSlide].original.title}
                        handle={slides[currentSlide].original.handle}
                        views={slides[currentSlide].original.views}
                        likes={slides[currentSlide].original.likes}
                        comments={slides[currentSlide].original.comments}
                      />
                      <div className="relative">
                        <VideoFrame
                          type="ai"
                          title={slides[currentSlide].ai.title}
                          handle={slides[currentSlide].ai.handle}
                          views={slides[currentSlide].ai.views}
                          likes={slides[currentSlide].ai.likes}
                          comments={slides[currentSlide].ai.comments}
                          growth={slides[currentSlide].ai.growth}
                        />
                        {/* Arrow Indicator */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Navigation Arrows */}
                    <div className="flex items-center justify-center gap-4 mt-6">
                      <button
                        onClick={prevSlide}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5 text-gray-400" />
                      </button>
                      <div className="flex gap-2">
                        {slides.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => setCurrentSlide(i)}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              currentSlide === i ? 'bg-orange-500 w-8' : 'bg-gray-600 hover:bg-gray-500'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={nextSlide}
                        className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-[#0B0B0B] to-[#111111]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Go Viral
              </span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
              Powerful features designed to help you create content at scale
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { title: 'AI-Powered Creation', desc: 'Advanced AI that understands what makes content viral' },
              { title: 'Multi-Platform Ready', desc: 'Optimized for TikTok, Instagram Reels, and YouTube Shorts' },
              { title: 'Batch Processing', desc: 'Create hundreds of videos in minutes, not hours' },
              { title: 'Auto Captions', desc: 'Beautiful captions that boost engagement by 65%' },
              { title: 'Trending Templates', desc: 'Always up-to-date templates based on viral data' },
              { title: 'One-Click Export', desc: 'Perfect quality exports with a single click' },
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center mb-4">
                  <Check className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-600 to-orange-700 p-12 md:p-16">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Transform Your Content?
              </h2>
              <p className="mt-4 text-orange-100 text-lg">
                Join thousands of creators who are already growing with AI-powered videos
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="outline" className="bg-white text-orange-600 border-white hover:bg-orange-50">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" className="bg-transparent border-white/30 hover:bg-white/10">
                  Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg">AI Video Generator</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2024 AI Video Generator. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
