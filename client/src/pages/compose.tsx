import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ThreadComposer from "@/components/thread/thread-composer";
import PreviewPanel from "@/components/thread/preview-panel";
import AiGenerator from "@/components/thread/ai-generator";
import HookGenerator from "@/components/thread/hook-generator";
import ViralInsights from "@/components/thread/viral-insights";
import AnalyticsDashboard from "@/components/creator/analytics-dashboard";
import PromotionTools from "@/components/creator/promotion-tools";
import ContentCalendar from "@/components/creator/content-calendar";
import AudienceInsights from "@/components/creator/audience-insights";
import ScheduleModal from "@/components/modals/schedule-modal";
import { Button } from "@/components/ui/button";
import { Save, Clock, Send } from "lucide-react";
import type { ThreadWithTweets, InsertThread, InsertTweet } from "@shared/schema";

export default function Compose() {
  const [tweets, setTweets] = useState<Array<{ id: string; content: string; position: number; characterCount: number }>>([
    { id: "temp-1", content: "", position: 0, characterCount: 0 }
  ]);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [showViralTools, setShowViralTools] = useState(false);
  const [showCreatorSuite, setShowCreatorSuite] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createThreadMutation = useMutation({
    mutationFn: async (threadData: InsertThread) => {
      const response = await apiRequest("POST", "/api/threads", threadData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/threads"] });
      toast({
        title: "Success",
        description: "Thread saved successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const createTweetMutation = useMutation({
    mutationFn: async (tweetData: InsertTweet) => {
      const response = await apiRequest("POST", "/api/tweets", tweetData);
      return response.json();
    },
  });

  const generateThreadMutation = useMutation({
    mutationFn: async ({ prompt, tempApiKey }: { prompt: string; tempApiKey?: string }) => {
      const response = await apiRequest("POST", "/api/threads/generate", { prompt, tempApiKey });
      return response.json();
    },
    onSuccess: (data) => {
      const generatedTweets = data.tweets.map((tweet: any, index: number) => ({
        id: `generated-${index}`,
        content: tweet.content,
        position: index,
        characterCount: tweet.content.length,
      }));
      setTweets(generatedTweets);
      toast({
        title: "Success",
        description: "Thread generated successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSaveDraft = async () => {
    try {
      const threadData: InsertThread = {
        userId: "default-user",
        title: tweets[0]?.content.slice(0, 50) || "Untitled Thread",
        status: "draft",
        scheduledAt: null,
        publishedAt: null,
      };

      const thread = await createThreadMutation.mutateAsync(threadData);

      // Save tweets
      for (const tweet of tweets) {
        if (tweet.content.trim()) {
          await createTweetMutation.mutateAsync({
            threadId: thread.id,
            content: tweet.content,
            position: tweet.position,
            characterCount: tweet.characterCount,
          });
        }
      }
    } catch (error) {
      console.error("Error saving draft:", error);
    }
  };

  const handleSchedule = async (scheduledAt: Date) => {
    try {
      const threadData: InsertThread = {
        userId: "default-user",
        title: tweets[0]?.content.slice(0, 50) || "Untitled Thread",
        status: "scheduled",
        scheduledAt,
        publishedAt: null,
      };

      const thread = await createThreadMutation.mutateAsync(threadData);

      for (const tweet of tweets) {
        if (tweet.content.trim()) {
          await createTweetMutation.mutateAsync({
            threadId: thread.id,
            content: tweet.content,
            position: tweet.position,
            characterCount: tweet.characterCount,
          });
        }
      }

      setIsScheduleModalOpen(false);
    } catch (error) {
      console.error("Error scheduling thread:", error);
    }
  };

  const handlePublishNow = async () => {
    try {
      const threadData: InsertThread = {
        userId: "default-user",
        title: tweets[0]?.content.slice(0, 50) || "Untitled Thread",
        status: "published",
        scheduledAt: null,
        publishedAt: new Date(),
      };

      const thread = await createThreadMutation.mutateAsync(threadData);

      for (const tweet of tweets) {
        if (tweet.content.trim()) {
          await createTweetMutation.mutateAsync({
            threadId: thread.id,
            content: tweet.content,
            position: tweet.position,
            characterCount: tweet.characterCount,
          });
        }
      }

      toast({
        title: "Success",
        description: "Thread published successfully",
      });
    } catch (error) {
      console.error("Error publishing thread:", error);
    }
  };

  const handleHookGenerated = (hook: string) => {
    const updatedTweets = [...tweets];
    if (updatedTweets[0]) {
      updatedTweets[0] = {
        ...updatedTweets[0],
        content: hook,
        characterCount: hook.length
      };
      setTweets(updatedTweets);
    }
  };

  const handleCtaGenerated = (cta: string) => {
    const lastTweetIndex = tweets.length - 1;
    const updatedTweets = [...tweets];
    if (updatedTweets[lastTweetIndex]) {
      updatedTweets[lastTweetIndex] = {
        ...updatedTweets[lastTweetIndex],
        content: cta,
        characterCount: cta.length
      };
      setTweets(updatedTweets);
    }
  };

  const handlePromotionGenerated = (content: string, type: string) => {
    if (type === "promotion") {
      // Replace first tweet with promotion content
      const updatedTweets = [...tweets];
      if (updatedTweets[0]) {
        updatedTweets[0] = {
          ...updatedTweets[0],
          content: content,
          characterCount: content.length
        };
        setTweets(updatedTweets);
      }
    }
  };

  const handleContentIdeaSelected = (idea: string) => {
    // Add idea as prompt for AI generation or as first tweet
    const updatedTweets = [...tweets];
    if (updatedTweets[0]) {
      updatedTweets[0] = {
        ...updatedTweets[0],
        content: idea,
        characterCount: idea.length
      };
      setTweets(updatedTweets);
    }
  };

  const handleLoadDemoThread = () => {
    const demoTweets = [
      {
        id: "demo-1",
        content: "🚀 5 game-changing productivity tips that transformed my work life:",
        position: 0,
        characterCount: 71
      },
      {
        id: "demo-2", 
        content: "1/ Time blocking: Instead of a to-do list, I schedule specific time blocks for each task. This prevents overcommitting and creates realistic expectations. 📅",
        position: 1,
        characterCount: 170
      },
      {
        id: "demo-3",
        content: "2/ The 2-minute rule: If something takes less than 2 minutes, do it immediately. Don't add it to your task list. This keeps small tasks from piling up. ⚡",
        position: 2,
        characterCount: 174
      },
      {
        id: "demo-4",
        content: "3/ Batch similar tasks: Reply to all emails at once, make all phone calls in one block. Context switching kills productivity. Group similar work together. 🎯",
        position: 3,
        characterCount: 179
      },
      {
        id: "demo-5",
        content: "What's your favorite productivity hack? Share it below! 👇\n\nP.S. If this was helpful, follow @threadcraft for more productivity tips! 🧵✨",
        position: 4,
        characterCount: 154
      }
    ];
    setTweets(demoTweets);
    setShowOnboarding(false);
    toast({
      title: "Demo thread loaded!",
      description: "Try editing the tweets or generating new ones with AI",
    });
  };

  return (
    <div className="flex-1 flex overflow-hidden h-full">
      <div className="flex-1 flex flex-col h-full">
        {/* Header */}
        <div className="border-b border-twitter-extra-light px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center space-x-3">
                <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-2">
                  <span className="font-bold text-lg">🧵</span>
                </div>
                <div>
                  <h2 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">ThreadCraft</h2>
                  <p className="text-twitter-gray">Create viral Twitter threads with AI assistance</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                onClick={() => setShowViralTools(!showViralTools)}
                className="text-gray-500 hover:text-gray-700 hover:bg-gray-50 text-sm"
              >
                🔥 Viral Tools
              </Button>
              <Button
                variant="ghost"
                onClick={() => setShowCreatorSuite(!showCreatorSuite)}
                className="text-gray-500 hover:text-gray-700 hover:bg-gray-50 text-sm"
              >
                🎯 Creator Suite
              </Button>
              <Button
                variant="ghost"
                onClick={handleSaveDraft}
                disabled={createThreadMutation.isPending}
                className="text-gray-500 hover:text-gray-700 hover:bg-gray-50 text-sm"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsScheduleModalOpen(true)}
                className="border-gray-300 text-gray-600 hover:bg-gray-50 text-sm"
              >
                <Clock className="w-4 h-4 mr-2" />
                Schedule
              </Button>
              <Button
                onClick={handlePublishNow}
                disabled={createThreadMutation.isPending}
                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-bold px-6 py-3 h-auto shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border-0 text-base"
                data-testid="button-publish-now"
              >
                <Send className="w-5 h-5 mr-2" />
                🚀 Publish Now
              </Button>
            </div>
          </div>
        </div>

        {/* Onboarding Section */}
        {showOnboarding && (
          <div className="flex-shrink-0 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-blue-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">👋 Welcome to ThreadCraft!</h3>
                <p className="text-gray-600 text-sm">Create viral Twitter threads with AI assistance. Start with our demo or generate your own.</p>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  onClick={handleLoadDemoThread}
                  variant="outline"
                  className="bg-white hover:bg-blue-50 border-blue-300 text-blue-700 font-medium"
                  data-testid="button-demo-thread"
                >
                  📝 Try Demo Thread
                </Button>
                <Button
                  onClick={() => setShowOnboarding(false)}
                  variant="ghost"
                  size="sm"
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* AI Generation Section */}
        <div className="flex-shrink-0">
          <AiGenerator
            onGenerate={(prompt, tempApiKey) => generateThreadMutation.mutate({ prompt, tempApiKey })}
            isGenerating={generateThreadMutation.isPending}
          />
        </div>

        {/* Viral Tools Section */}
        {showViralTools && (
          <div className="flex-shrink-0 px-6 py-4 border-b border-twitter-extra-light space-y-4">
            <HookGenerator
              onHookGenerated={handleHookGenerated}
              onCtaGenerated={handleCtaGenerated}
            />
          </div>
        )}

        {/* Creator Suite Section */}
        {showCreatorSuite && (
          <div className="flex-shrink-0 px-6 py-4 border-b border-twitter-extra-light">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <PromotionTools onPromotionGenerated={handlePromotionGenerated} />
              <ContentCalendar onIdeaSelected={handleContentIdeaSelected} />
            </div>
          </div>
        )}

        {/* Thread Composer - Scrollable Area */}
        <div className="flex-1 overflow-hidden">
          <ThreadComposer
            tweets={tweets}
            onTweetsChange={setTweets}
            isGenerating={generateThreadMutation.isPending}
          />
        </div>
      </div>

      {/* Preview Panel - Enhanced with Analytics */}
      <div className="w-80 border-l border-twitter-extra-light flex flex-col">
        <PreviewPanel tweets={tweets} />
        
        {/* Analytics Section */}
        <div className="flex-1 overflow-y-auto">
          {showViralTools && (
            <div className="p-4 border-t border-twitter-extra-light">
              <ViralInsights tweets={tweets} />
            </div>
          )}
          
          {showCreatorSuite && (
            <div className="p-4 border-t border-twitter-extra-light space-y-4">
              <AnalyticsDashboard tweets={tweets} />
              <AudienceInsights tweets={tweets} />
            </div>
          )}
        </div>
      </div>

      {/* Schedule Modal */}
      <ScheduleModal
        isOpen={isScheduleModalOpen}
        onClose={() => setIsScheduleModalOpen(false)}
        onSchedule={handleSchedule}
      />
    </div>
  );
}
