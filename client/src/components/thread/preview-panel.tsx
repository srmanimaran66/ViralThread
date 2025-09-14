import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Smartphone, Info, Calendar, Clock } from "lucide-react";
import type { User } from "@shared/schema";

interface Tweet {
  id: string;
  content: string;
  position: number;
  characterCount: number;
}

interface PreviewPanelProps {
  tweets: Tweet[];
}

export default function PreviewPanel({ tweets }: PreviewPanelProps) {
  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const averageCharacters = tweets.length > 0 
    ? Math.round(tweets.reduce((sum, tweet) => sum + tweet.characterCount, 0) / tweets.length)
    : 0;

  const estimatedReadTime = Math.max(1, Math.round(averageCharacters * tweets.length / 5)); // Rough estimate

  // Thread length recommendations based on viral thread best practices
  const getThreadLengthRecommendation = () => {
    const tweetCount = tweets.length;
    
    if (tweetCount <= 1) {
      return {
        status: "start",
        message: "Add more tweets to create a thread",
        color: "text-gray-500",
        bgColor: "bg-gray-50",
        icon: "🧵"
      };
    } else if (tweetCount >= 2 && tweetCount <= 5) {
      return {
        status: "good",
        message: "Perfect length for quick insights",
        color: "text-green-600",
        bgColor: "bg-green-50",
        icon: "✅"
      };
    } else if (tweetCount >= 6 && tweetCount <= 10) {
      return {
        status: "optimal",
        message: "Optimal for viral engagement",
        color: "text-blue-600",
        bgColor: "bg-blue-50",
        icon: "🚀"
      };
    } else if (tweetCount >= 11 && tweetCount <= 15) {
      return {
        status: "detailed",
        message: "Great for detailed explanations",
        color: "text-purple-600",
        bgColor: "bg-purple-50",
        icon: "📚"
      };
    } else {
      return {
        status: "long",
        message: "Consider breaking into multiple threads",
        color: "text-amber-600",
        bgColor: "bg-amber-50",
        icon: "⚠️"
      };
    }
  };

  const lengthRecommendation = getThreadLengthRecommendation();

  return (
    <div className="w-80 border-l border-twitter-extra-light bg-twitter-background bg-opacity-30 flex-shrink-0">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-twitter-dark">Preview</h3>
          <Button
            size="sm"
            variant="outline"
            className="border-twitter-extra-light text-twitter-gray hover:bg-twitter-background"
          >
            <Smartphone className="w-4 h-4 mr-1" />
            Mobile
          </Button>
        </div>

        {/* Twitter Preview */}
        <Card className="mb-6 border-twitter-extra-light">
          <CardContent className="p-4 space-y-4">
            {tweets.slice(0, 2).map((tweet, index) => (
              <div key={tweet.id}>
                <div className="flex space-x-3">
                  <div className="w-10 h-10 bg-twitter-blue rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-medium">
                      {user?.initials || "JD"}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-1 mb-1">
                      <span className="font-bold text-twitter-dark text-sm">
                        {user?.name || "John Doe"}
                      </span>
                      <span className="text-twitter-gray text-sm">
                        {user?.handle || "@johndoe"}
                      </span>
                      <span className="text-twitter-gray text-sm">·</span>
                      <span className="text-twitter-gray text-sm">now</span>
                    </div>
                    <div className="text-twitter-dark text-sm leading-relaxed mb-3">
                      {tweet.content || "Start typing to see preview..."}
                    </div>
                    <div className="flex items-center justify-between text-twitter-gray">
                      <button className="flex items-center space-x-2 hover:text-twitter-blue transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span className="text-xs">12</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-green-500 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span className="text-xs">34</span>
                      </button>
                      <button className="flex items-center space-x-2 hover:text-red-500 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span className="text-xs">142</span>
                      </button>
                      <button className="hover:text-twitter-blue transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>

                {index < tweets.length - 1 && index < 1 && (
                  <div className="flex items-center space-x-3 my-2">
                    <div className="w-10 h-1 border-l-2 border-twitter-extra-light ml-5"></div>
                    <span className="text-twitter-gray text-xs">Show this thread</span>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Scheduling Section */}
        <Card className="mb-6 border-twitter-extra-light">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-twitter-dark flex items-center">
              <Clock className="w-4 h-4 text-twitter-gray mr-2" />
              Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label htmlFor="date" className="text-sm text-twitter-gray">Date</Label>
              <Input
                id="date"
                type="date"
                className="mt-1 border-twitter-extra-light focus:ring-twitter-blue focus:border-twitter-blue"
              />
            </div>
            <div>
              <Label htmlFor="time" className="text-sm text-twitter-gray">Time</Label>
              <Input
                id="time"
                type="time"
                className="mt-1 border-twitter-extra-light focus:ring-twitter-blue focus:border-twitter-blue"
              />
            </div>
            <div className="bg-twitter-background bg-opacity-50 rounded-lg p-3">
              <div className="flex items-center space-x-2 text-sm text-twitter-gray">
                <Info className="w-4 h-4" />
                <span>Optimal posting time: 2-3 PM EST</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Thread Stats */}
        <Card className="border-twitter-extra-light">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-twitter-dark">Thread Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-twitter-gray">Total tweets:</span>
              <span className="font-medium text-twitter-dark">{tweets.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-twitter-gray">Avg. characters:</span>
              <span className="font-medium text-twitter-dark">{averageCharacters}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-twitter-gray">Est. read time:</span>
              <span className="font-medium text-twitter-dark">{estimatedReadTime}s</span>
            </div>
            
            {/* Thread length recommendation */}
            <div className={`${lengthRecommendation.bgColor} rounded-lg p-3 mt-3 border-l-4 border-l-blue-400`}>
              <div className="flex items-center space-x-2">
                <span className="text-lg">{lengthRecommendation.icon}</span>
                <div>
                  <div className="text-xs font-medium text-gray-700">Length Recommendation</div>
                  <div className={`text-xs ${lengthRecommendation.color} font-medium`}>
                    {lengthRecommendation.message}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
