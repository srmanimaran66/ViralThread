import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Loader2, Key, Lightbulb } from "lucide-react";

interface AiGeneratorProps {
  onGenerate: (prompt: string, tempApiKey?: string) => void;
  isGenerating: boolean;
}

const TEMPLATE_PROMPTS = [
  { 
    label: "🚀 Business Tips", 
    prompt: "5 essential business tips for startup founders", 
    category: "business" 
  },
  { 
    label: "💡 Life Advice", 
    prompt: "Life lessons I wish I knew in my 20s", 
    category: "personal" 
  },
  { 
    label: "📚 Learning & Growth", 
    prompt: "How to learn any skill faster using proven techniques", 
    category: "education" 
  },
  { 
    label: "💻 Tech Insights", 
    prompt: "Frontend development trends that are changing the industry", 
    category: "tech" 
  },
  { 
    label: "🎯 Productivity", 
    prompt: "Productivity systems that actually work for busy professionals", 
    category: "productivity" 
  },
  { 
    label: "✨ Inspiration", 
    prompt: "Daily habits that transformed my mindset and success", 
    category: "inspiration" 
  }
];

export default function AiGenerator({ onGenerate, isGenerating }: AiGeneratorProps) {
  const [prompt, setPrompt] = useState("");
  const [tempApiKey, setTempApiKey] = useState("");
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);
  const [showTemplates, setShowTemplates] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt.trim(), tempApiKey || undefined);
      setShowTemplates(false);
    }
  };

  const handleTemplateSelect = (templatePrompt: string) => {
    setPrompt(templatePrompt);
    setShowTemplates(false);
  };

  return (
    <div className="border-b border-twitter-extra-light px-6 py-4 bg-twitter-background bg-opacity-50">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <Input
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your thread topic (e.g., 'Tips for remote work productivity')"
                className="border-twitter-extra-light focus:ring-twitter-blue focus:border-twitter-blue"
                disabled={isGenerating}
              />
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowTemplates(!showTemplates)}
              className="border-gray-300 text-gray-600 hover:bg-gray-50"
            >
              <Lightbulb className="w-4 h-4 mr-1" />
              Templates
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowApiKeyInput(!showApiKeyInput)}
              className="text-gray-400 hover:text-gray-600 border-none"
            >
              <Key className="w-4 h-4" />
            </Button>
            <Button
              type="submit"
              disabled={!prompt.trim() || isGenerating}
              className="relative bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold px-6 py-3 h-auto shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-0 text-base overflow-hidden group motion-safe:animate-pulse-glow"
              data-testid="button-generate-ai"
            >
              {isGenerating ? (
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5 mr-2" />
              )}
              {isGenerating ? "Generating..." : "✨ Generate with AI"}
            </Button>
          </div>

          {/* Template Suggestions */}
          {showTemplates && (
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-lg">
              <h4 className="text-sm font-medium text-gray-800 mb-3">Popular thread ideas:</h4>
              <div className="grid grid-cols-2 gap-2">
                {TEMPLATE_PROMPTS.map((template, index) => (
                  <button
                    key={index}
                    onClick={() => handleTemplateSelect(template.prompt)}
                    className="text-left p-3 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors text-sm border border-gray-200 hover:border-blue-300"
                    data-testid={`template-${template.category}`}
                  >
                    <div className="font-medium text-gray-800">{template.label}</div>
                    <div className="text-gray-600 text-xs mt-1 line-clamp-2">{template.prompt}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {showApiKeyInput && (
          <div className="flex items-center space-x-3">
            <div className="flex-1">
              <Input
                type="password"
                value={tempApiKey}
                onChange={(e) => setTempApiKey(e.target.value)}
                placeholder="Enter your OpenAI API key (temporary workaround for Replit caching)"
                className="border-twitter-extra-light focus:ring-twitter-blue focus:border-twitter-blue text-xs"
                disabled={isGenerating}
              />
            </div>
            <div className="text-xs text-twitter-gray">
              Temporary fix for environment issues
            </div>
          </div>
        )}
      </form>
      
      <div className="mt-2 text-xs text-twitter-gray">
        {showApiKeyInput ? (
          <div className="flex items-center space-x-2">
            <span className="text-green-600">🔒</span>
            <span>Your API key is only used for this request and not stored anywhere.</span>
          </div>
        ) : (
          <div className="flex items-center space-x-2">
            <span>💡</span>
            <span>Tip: Click the Templates button for inspiration or the key icon if AI generation fails.</span>
          </div>
        )}
      </div>
    </div>
  );
}
