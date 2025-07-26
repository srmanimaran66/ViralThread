import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles, Loader2, Key } from "lucide-react";

interface AiGeneratorProps {
  onGenerate: (prompt: string, tempApiKey?: string) => void;
  isGenerating: boolean;
}

export default function AiGenerator({ onGenerate, isGenerating }: AiGeneratorProps) {
  const [prompt, setPrompt] = useState("");
  const [tempApiKey, setTempApiKey] = useState("");
  const [showApiKeyInput, setShowApiKeyInput] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt.trim(), tempApiKey || undefined);
    }
  };

  return (
    <div className="border-b border-twitter-extra-light px-6 py-4 bg-twitter-background bg-opacity-50">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex items-center space-x-3">
          <div className="flex-1">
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
            onClick={() => setShowApiKeyInput(!showApiKeyInput)}
            className="border-twitter-extra-light"
          >
            <Key className="w-4 h-4" />
          </Button>
          <Button
            type="submit"
            disabled={!prompt.trim() || isGenerating}
            className="bg-gradient-to-r from-purple-500 to-twitter-blue hover:from-purple-600 hover:to-blue-600 text-white font-medium"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4 mr-2" />
            )}
            {isGenerating ? "Generating..." : "Generate with AI"}
          </Button>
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
          <span>Your API key is only used for this request and not stored anywhere.</span>
        ) : (
          <span>Tip: Click the key icon if AI generation fails due to environment issues. All other features work perfectly!</span>
        )}
      </div>
    </div>
  );
}
