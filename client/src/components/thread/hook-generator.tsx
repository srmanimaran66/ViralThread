import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Copy, RefreshCw } from "lucide-react";

const HOOK_TEMPLATES = {
  "controversial": "If you use it right, {topic} is the most powerful {result} in the world. Here's why most people get it wrong:",
  "achievement": "I {achievement} in {timeframe}. Here's the exact {method} I used:",
  "mistake": "I made a {mistake} that cost me {consequence}. Here are the {number} lessons I learned:",
  "curiosity": "Nobody talks about this, but {insight}. Here's what you need to know:",
  "transformation": "{timeframe} ago, I was {before_state}. Today, I {after_state}. Here's what changed everything:",
  "list": "After {experience}, here are the {number} {insights} that actually work:",
  "problem": "Struggling with {problem}? Here's the exact strategy that {solution}:"
};

const CTA_TEMPLATES = {
  "engagement": "Found this helpful? Retweet to share with others who need this",
  "follow": "Follow me for daily {topic} insights that actually work",
  "save": "Save this thread for later reference - you'll thank me later",
  "comment": "What's your biggest struggle with {topic}? Share in the comments",
  "tag": "Tag someone who needs to see this",
  "dm": "DM me '{keyword}' for the complete template"
};

interface HookGeneratorProps {
  onHookGenerated: (hook: string) => void;
  onCtaGenerated: (cta: string) => void;
}

export default function HookGenerator({ onHookGenerated, onCtaGenerated }: HookGeneratorProps) {
  const [topic, setTopic] = useState("");
  const [hookType, setHookType] = useState("");
  const [ctaType, setCtaType] = useState("");
  const [generatedHook, setGeneratedHook] = useState("");
  const [generatedCta, setGeneratedCta] = useState("");

  const generateHook = () => {
    if (!topic || !hookType) return;
    
    const template = HOOK_TEMPLATES[hookType as keyof typeof HOOK_TEMPLATES];
    
    // Simple placeholder replacement - can be enhanced with AI
    const hook = template
      .replace(/{topic}/g, topic)
      .replace(/{result}/g, "tool")
      .replace(/{achievement}/g, "built a successful business")
      .replace(/{timeframe}/g, "6 months")
      .replace(/{method}/g, "strategy")
      .replace(/{mistake}/g, "costly mistake")
      .replace(/{consequence}/g, "thousands of dollars")
      .replace(/{number}/g, "5")
      .replace(/{insight}/g, `the secret to ${topic}`)
      .replace(/{before_state}/g, "struggling")
      .replace(/{after_state}/g, "successful")
      .replace(/{experience}/g, `studying ${topic} for years`)
      .replace(/{insights}/g, `${topic} strategies`)
      .replace(/{problem}/g, topic)
      .replace(/{solution}/g, "doubled my results");
    
    setGeneratedHook(hook);
  };

  const generateCta = () => {
    if (!ctaType) return;
    
    const template = CTA_TEMPLATES[ctaType as keyof typeof CTA_TEMPLATES];
    const cta = template
      .replace(/{topic}/g, topic || "productivity")
      .replace(/{keyword}/g, "GUIDE");
    
    setGeneratedCta(cta);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <Card className="border-twitter-extra-light">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-twitter-dark">
          <Zap className="w-5 h-5 text-yellow-500" />
          Viral Hook & CTA Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium text-twitter-gray mb-2 block">
            Thread Topic
          </label>
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., productivity, marketing, coding"
            className="border-twitter-extra-light focus:ring-twitter-blue"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-twitter-gray mb-2 block">
              Hook Type
            </label>
            <Select value={hookType} onValueChange={setHookType}>
              <SelectTrigger className="border-twitter-extra-light">
                <SelectValue placeholder="Choose hook style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="controversial">Controversial Statement</SelectItem>
                <SelectItem value="achievement">Achievement/Results</SelectItem>
                <SelectItem value="mistake">Mistake/Lesson</SelectItem>
                <SelectItem value="curiosity">Curiosity Gap</SelectItem>
                <SelectItem value="transformation">Transformation Story</SelectItem>
                <SelectItem value="list">List/Tips</SelectItem>
                <SelectItem value="problem">Problem/Solution</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-twitter-gray mb-2 block">
              Call-to-Action Type
            </label>
            <Select value={ctaType} onValueChange={setCtaType}>
              <SelectTrigger className="border-twitter-extra-light">
                <SelectValue placeholder="Choose CTA style" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="engagement">Retweet Request</SelectItem>
                <SelectItem value="follow">Follow Me</SelectItem>
                <SelectItem value="save">Save Thread</SelectItem>
                <SelectItem value="comment">Ask Question</SelectItem>
                <SelectItem value="tag">Tag Someone</SelectItem>
                <SelectItem value="dm">DM for More</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={generateHook}
            disabled={!topic || !hookType}
            className="bg-twitter-blue hover:bg-blue-600 text-white"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Generate Hook
          </Button>
          <Button
            onClick={generateCta}
            disabled={!ctaType}
            variant="outline"
            className="border-twitter-extra-light"
          >
            Generate CTA
          </Button>
        </div>

        {generatedHook && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-twitter-gray">Generated Hook:</label>
            <div className="relative">
              <div className="p-3 bg-twitter-background rounded-lg border border-twitter-extra-light text-sm">
                {generatedHook}
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-1 right-1"
                onClick={() => {
                  copyToClipboard(generatedHook);
                  onHookGenerated(generatedHook);
                }}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {generatedCta && (
          <div className="space-y-2">
            <label className="text-sm font-medium text-twitter-gray">Generated CTA:</label>
            <div className="relative">
              <div className="p-3 bg-twitter-background rounded-lg border border-twitter-extra-light text-sm">
                {generatedCta}
              </div>
              <Button
                size="sm"
                variant="ghost"
                className="absolute top-1 right-1"
                onClick={() => {
                  copyToClipboard(generatedCta);
                  onCtaGenerated(generatedCta);
                }}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}