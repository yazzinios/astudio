import { useState, useRef } from 'react';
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
  Music2,
  Video,
  Image as ImageIcon,
  Wand2,
  Loader2,
  Download,
  Copy,
  Trash2,
  Settings,
  X,
  Menu,
  Loader
} from 'lucide-react';

// Types
type TabType = 'landing' | 'create' | 'gallery';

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
const Button = ({ variant = 'primary', children, className = '', disabled = false, onClick }: { variant?: 'primary' | 'outline' | 'ghost'; children: React.ReactNode; className?: string; disabled?: boolean; onClick?: () => void }) => {
  const variants = {
    primary: 'bg-orange-500 hover:bg-orange-600 text-white glow-orange disabled:opacity-50 disabled:cursor-not-allowed',
    outline: 'bg-transparent hover:bg-white/5 text-white border border-white/20 hover:border-white/30',
    ghost: 'bg-transparent hover:bg-white/5 text-gray-400 hover:text-white',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${variants[variant]} ${className}`}
    >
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

    <div className="relative aspect-[9/16] bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
          <Play className="w-8 h-8 text-white" fill="white" />
        </div>
      </div>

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

      {growth && (
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-green-500/20 border border-green-500/30">
          <span className="text-green-400 text-sm font-bold">+{growth}</span>
        </div>
      )}
    </div>

    <div className="flex items-center justify-between px-4 py-3 bg-black/30">
      <span className="flex items-center gap-1 text-gray-400 text-xs">
        <Eye className="w-3 h-3" /> {views}
      </span>
    </div>
  </div>
);

// API Configuration Modal
const APIConfigModal = ({ isOpen, onClose, onSave, apiKey, setApiKey, provider }: {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  apiKey: string;
  setApiKey: (key: string) => void;
  provider: 'huggingface' | 'openrouter';
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-md bg-gray-900 rounded-2xl border border-white/10 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Configure API</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">
              {provider === 'huggingface' ? 'Hugging Face' : 'OpenRouter'} API Key
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key..."
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          <p className="text-xs text-gray-500">
            {provider === 'huggingface'
              ? 'Get your free API key from huggingface.co/settings/tokens'
              : 'Get your API key from openrouter.ai/keys'}
          </p>

          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button onClick={onSave} className="flex-1">
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Generation Modal Component
const GenerationModal = ({ isOpen, onClose, result, type }: {
  isOpen: boolean;
  onClose: () => void;
  result: { image?: string; video?: string; prompt?: string } | null;
  type: 'video' | 'image';
}) => {
  if (!isOpen || !result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-gray-900 rounded-2xl border border-white/10 overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h3 className="text-lg font-bold">Generated {type === 'video' ? 'Video' : 'Image'}</h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4">
          {result.image && (
            <img src={result.image} alt="Generated" className="w-full rounded-xl" />
          )}
          {result.video && (
            <video src={result.video} controls className="w-full rounded-xl" />
          )}
        </div>

        <div className="p-4 border-t border-white/10">
          <p className="text-sm text-gray-400 mb-4">
            <span className="font-medium text-white">Prompt:</span> {result.prompt}
          </p>
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              <Copy className="w-4 h-4" />
              Copy Prompt
            </Button>
            <Button className="flex-1">
              <Download className="w-4 h-4" />
              Download
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Create Page Component
const CreatePage = ({
  apiKey,
  setApiKey,
  apiProvider,
  setApiProvider
}: {
  apiKey: string;
  setApiKey: (key: string) => void;
  apiProvider: 'huggingface' | 'openrouter';
  setApiProvider: (p: 'huggingface' | 'openrouter') => void;
}) => {
  const [mode, setMode] = useState<'video' | 'image'>('video');
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showConfig, setShowConfig] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [generatedResult, setGeneratedResult] = useState<{ image?: string; video?: string; prompt?: string } | null>(null);
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [duration, setDuration] = useState('4');
  const [style, setStyle] = useState('cinematic');
  const [seed, setSeed] = useState<number | undefined>(undefined);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    if (!apiKey) {
      setShowConfig(true);
      return;
    }

    setIsGenerating(true);
    setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(prev + Math.random() * 15, 95));
    }, 500);

    try {
      if (apiProvider === 'huggingface') {
        if (mode === 'image') {
          // Hugging Face Image Generation API
          const response = await fetch(
            "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0",
            {
              headers: {
                Authorization: `Bearer ${apiKey}`,
              },
              method: "POST",
              body: JSON.stringify({
                inputs: prompt,
                parameters: {
                  negative_prompt: negativePrompt,
                  num_inference_steps: 50,
                },
              }),
            }
          );

          if (!response.ok) {
            throw new Error('API request failed');
          }

          const blob = await response.blob();
          const imageUrl = URL.createObjectURL(blob);
          setGeneratedResult({ image: imageUrl, prompt });
        } else {
          // Hugging Face Video Generation API
          const response = await fetch(
            "https://api-inference.huggingface.co/models/damo-vilab/text-to-video-ms-1.7b",
            {
              headers: {
                Authorization: `Bearer ${apiKey}`,
              },
              method: "POST",
              body: JSON.stringify({
                inputs: prompt,
                parameters: {
                  num_inference_steps: 40,
                  height: 512,
                  width: 512,
                },
              }),
            }
          );

          if (!response.ok) {
            throw new Error('API request failed');
          }

          const blob = await response.blob();
          const videoUrl = URL.createObjectURL(blob);
          setGeneratedResult({ video: videoUrl, prompt });
        }
      } else {
        // OpenRouter API
        const model = mode === 'image'
          ? "openai/dall-e-3"
          : "openai/sora-1";

        const response = await fetch("https://openrouter.ai/api/v1/images/generations", {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify({
            model: mode === 'image' ? "dall-e-3" : "sora-1",
            prompt: prompt,
          }),
        });

        if (!response.ok) {
          throw new Error('API request failed');
        }

        const data = await response.json();

        if (mode === 'image' && data.data?.[0]?.url) {
          setGeneratedResult({ image: data.data[0].url, prompt });
        } else if (data.data?.[0]?.url) {
          setGeneratedResult({ video: data.data[0].url, prompt });
        } else {
          // Fallback demo result
          setGeneratedResult({
            image: `https://picsum.photos/seed/${Date.now()}/1024/576`,
            prompt
          });
        }
      }

      setProgress(100);
      setTimeout(() => {
        setShowResult(true);
        setIsGenerating(false);
      }, 500);
    } catch (error) {
      console.error('Generation error:', error);
      setIsGenerating(false);

      // Demo fallback
      setGeneratedResult({
        image: `https://picsum.photos/seed/${Date.now()}/1024/576`,
        prompt
      });
      setShowResult(true);
    } finally {
      clearInterval(progressInterval);
    }
  };

  const presetPrompts = {
    video: [
      "A serene mountain landscape at sunset with birds flying",
      "Close-up of a coffee being poured with steam rising",
      "Time-lapse of a flower blooming in a dark studio",
      "Ocean waves crashing on a beach at golden hour"
    ],
    image: [
      "A futuristic city with flying cars and neon lights",
      "A cozy coffee shop interior with warm lighting",
      "Abstract geometric patterns in vibrant colors",
      "A majestic lion in the savanna at sunset"
    ]
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white py-8">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Create</h1>
            <p className="text-gray-400 mt-1">Generate stunning {mode === 'video' ? 'videos' : 'images'} with AI</p>
          </div>
          <Button variant="outline" onClick={() => setShowConfig(true)}>
            <Settings className="w-4 h-4" />
            API Settings
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Settings */}
          <div className="lg:col-span-2 space-y-6">
            {/* Mode Selector */}
            <div className="flex gap-4 p-1.5 rounded-xl bg-white/5 border border-white/10">
              <button
                onClick={() => setMode('video')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
                  mode === 'video'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Video className="w-5 h-5" />
                Video
              </button>
              <button
                onClick={() => setMode('image')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-all ${
                  mode === 'image'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <ImageIcon className="w-5 h-5" />
                Image
              </button>
            </div>

            {/* Prompt Input */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <label className="text-sm font-medium text-gray-400">Prompt</label>
                <button
                  onClick={() => {
                    const presets = presetPrompts[mode];
                    setPrompt(presets[Math.floor(Math.random() * presets.length)]);
                  }}
                  className="text-xs text-orange-400 hover:text-orange-300 flex items-center gap-1"
                >
                  <Wand2 className="w-3 h-3" />
                  Random
                </button>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={mode === 'video'
                  ? "Describe your video... e.g., 'A serene mountain landscape at sunset with birds flying'"
                  : "Describe your image... e.g., 'A futuristic city with flying cars and neon lights'"
                }
                className="w-full h-32 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 resize-none"
              />

              {/* Negative Prompt */}
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-400 mb-2 block">Negative Prompt (optional)</label>
                <input
                  type="text"
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                  placeholder="What to avoid in the output..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-white/10">
              <h3 className="text-sm font-medium text-gray-400 mb-4">Advanced Settings</h3>

              <div className="grid grid-cols-2 gap-4">
                {/* Aspect Ratio */}
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Aspect Ratio</label>
                  <select
                    value={aspectRatio}
                    onChange={(e) => setAspectRatio(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="16:9">16:9 (Landscape)</option>
                    <option value="9:16">9:16 (Portrait)</option>
                    <option value="1:1">1:1 (Square)</option>
                    <option value="4:3">4:3</option>
                    <option value="21:9">21:9 (Cinematic)</option>
                  </select>
                </div>

                {/* Style */}
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Style</label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-orange-500"
                  >
                    <option value="cinematic">Cinematic</option>
                    <option value="photorealistic">Photorealistic</option>
                    <option value="anime">Anime</option>
                    <option value="abstract">Abstract</option>
                    <option value="minimalist">Minimalist</option>
                    <option value="vibrant">Vibrant</option>
                  </select>
                </div>

                {/* Duration (Video only) */}
                {mode === 'video' && (
                  <div>
                    <label className="text-xs text-gray-500 mb-2 block">Duration</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="4">4 seconds</option>
                      <option value="8">8 seconds</option>
                      <option value="16">16 seconds</option>
                    </select>
                  </div>
                )}

                {/* Seed */}
                <div>
                  <label className="text-xs text-gray-500 mb-2 block">Seed (optional)</label>
                  <input
                    type="number"
                    value={seed || ''}
                    onChange={(e) => setSeed(e.target.value ? parseInt(e.target.value) : undefined)}
                    placeholder="Random"
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={!prompt.trim() || isGenerating}
              className="w-full text-lg py-4"
            >
              {isGenerating ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate {mode === 'video' ? 'Video' : 'Image'}
                </>
              )}
            </Button>

            {/* Progress Bar */}
            {isGenerating && (
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Progress</span>
                  <span className="text-sm text-orange-400">{Math.round(progress)}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {progress < 30 && "Loading AI model..."}
                  {progress >= 30 && progress < 60 && "Generating frames..."}
                  {progress >= 60 && progress < 90 && "Rendering output..."}
                  {progress >= 90 && "Finalizing..."}
                </p>
              </div>
            )}
          </div>

          {/* Right Column - Preview & Tips */}
          <div className="space-y-6">
            {/* Preview */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-white/10">
              <h3 className="text-sm font-medium text-gray-400 mb-4">Preview</h3>
              <div
                className="aspect-video rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center border border-dashed border-white/20"
                style={{ aspectRatio }}
              >
                {isGenerating ? (
                  <Loader2 className="w-12 h-12 text-orange-500 animate-spin" />
                ) : (
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto rounded-full bg-white/5 flex items-center justify-center mb-3">
                      {mode === 'video' ? (
                        <Video className="w-8 h-8 text-gray-600" />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-gray-600" />
                      )}
                    </div>
                    <p className="text-sm text-gray-500">Your {mode} will appear here</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tips */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/80 to-gray-900/40 border border-white/10">
              <h3 className="text-sm font-medium text-gray-400 mb-4">Tips for Better Results</h3>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Be specific and descriptive in your prompts</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Mention lighting, mood, and style preferences</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Use negative prompts to avoid unwanted elements</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>Try different styles for varied results</span>
                </li>
              </ul>
            </div>

            {/* API Status */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">API Status</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  apiKey
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {apiKey ? 'Configured' : 'Not Set'}
                </span>
              </div>
              <p className="text-xs text-gray-500">
                Using: {apiProvider === 'huggingface' ? 'Hugging Face' : 'OpenRouter'} API
              </p>
              {!apiKey && (
                <Button variant="ghost" className="w-full mt-3 text-xs" onClick={() => setShowConfig(true)}>
                  Configure API Key
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* API Config Modal */}
      <APIConfigModal
        isOpen={showConfig}
        onClose={() => setShowConfig(false)}
        onSave={() => setShowConfig(false)}
        apiKey={apiKey}
        setApiKey={setApiKey}
        provider={apiProvider}
      />

      {/* Result Modal */}
      <GenerationModal
        isOpen={showResult}
        onClose={() => setShowResult(false)}
        result={generatedResult}
        type={mode}
      />
    </div>
  );
};

// Main App Component
function App() {
  const [activeTab, setActiveTab] = useState<TabType>('landing');
  const [activeNiche, setActiveNiche] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [apiKey, setApiKey] = useState('');
  const [apiProvider, setApiProvider] = useState<'huggingface' | 'openrouter'>('huggingface');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  // Navigation Component
  const Navigation = () => (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0B0B0B]/80 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg">AI Studio</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('landing')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'landing'
                  ? 'bg-white/10 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('create')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === 'create'
                  ? 'bg-orange-500 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Create
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { setActiveTab('landing'); setMobileMenuOpen(false); }}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'landing'
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => { setActiveTab('create'); setMobileMenuOpen(false); }}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'create'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Create
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  // Landing Page Component
  const LandingPage = () => (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Glow Effects */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-orange-600/10 rounded-full blur-[128px]" />

        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="relative z-10">
              <Badge color="orange">
                <Sparkles className="w-3 h-3" />
                Faceless AI Videos
              </Badge>

              <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
                Create Viral Videos{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                  in Seconds
                </span>
              </h1>

              <p className="mt-6 text-lg md:text-xl text-gray-400 max-w-xl">
                Transform trending content into unique, scroll-stopping videos with our AI autopilot. No filming, no editing—just results.
              </p>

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

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button onClick={() => setActiveTab('create')} className="text-lg px-8 py-4">
                  Start Creating
                  <ArrowRight className="w-5 h-5" />
                </Button>
                <Button variant="outline" className="text-lg px-8 py-4">
                  View Examples
                </Button>
              </div>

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

              <div className="mt-16">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
                  How It Works
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StepCard
                    number="1"
                    title="Set It"
                    description="Enter your creative prompt"
                    icon={<Zap className="w-6 h-6 text-white" />}
                  />
                  <StepCard
                    number="2"
                    title="Create It"
                    description="AI generates your content"
                    icon={<Sparkles className="w-6 h-6 text-white" />}
                  />
                  <StepCard
                    number="3"
                    title="Share It"
                    description="Download and share anywhere"
                    icon={<Check className="w-6 h-6 text-white" />}
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Interactive Demo */}
            <div className="relative">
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
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                          <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center">
                            <ArrowRight className="w-4 h-4 text-white" />
                          </div>
                        </div>
                      </div>
                    </div>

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
                <Button onClick={() => setActiveTab('create')} className="bg-white text-orange-600 hover:bg-orange-50">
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
              <span className="font-bold text-lg">AI Studio</span>
            </div>
            <p className="text-gray-500 text-sm">
              © 2024 AI Studio. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white">
      <Navigation />

      <main className="pt-16">
        {activeTab === 'landing' && <LandingPage />}
        {activeTab === 'create' && (
          <CreatePage
            apiKey={apiKey}
            setApiKey={setApiKey}
            apiProvider={apiProvider}
            setApiProvider={setApiProvider}
          />
        )}
      </main>
    </div>
  );
}

export default App;
