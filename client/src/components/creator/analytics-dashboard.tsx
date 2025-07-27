import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, TrendingUp, Users, Eye, MessageCircle, Repeat, ExternalLink } from "lucide-react";

interface AnalyticsDashboardProps {
  tweets: Array<{ content: string; characterCount: number }>;
}

export default function AnalyticsDashboard({ tweets }: AnalyticsDashboardProps) {
  const getThreadStats = () => {
    const totalChars = tweets.reduce((sum, tweet) => sum + tweet.characterCount, 0);
    const avgCharsPerTweet = Math.round(totalChars / tweets.length);
    const hasLinks = tweets.some(tweet => tweet.content.includes('http'));
    const hasMentions = tweets.some(tweet => tweet.content.includes('@'));
    const hasHashtags = tweets.some(tweet => tweet.content.includes('#'));
    
    return {
      totalTweets: tweets.length,
      totalChars,
      avgCharsPerTweet,
      hasLinks,
      hasMentions,
      hasHashtags
    };
  };

  const getEngagementPrediction = () => {
    const stats = getThreadStats();
    let score = 50; // Base score
    
    // Thread length optimization
    if (stats.totalTweets >= 5 && stats.totalTweets <= 7) score += 20;
    else if (stats.totalTweets >= 3 && stats.totalTweets <= 10) score += 10;
    
    // Character optimization
    if (stats.avgCharsPerTweet >= 100 && stats.avgCharsPerTweet <= 200) score += 15;
    
    // Engagement elements
    if (stats.hasLinks) score += 5;
    if (stats.hasMentions) score += 10;
    if (stats.hasHashtags) score += 10;
    
    return Math.min(Math.max(score, 0), 100);
  };

  const getMonetizationPotential = () => {
    const stats = getThreadStats();
    const engagementScore = getEngagementPrediction();
    
    if (engagementScore >= 80 && stats.totalTweets >= 5) return "High";
    if (engagementScore >= 60 && stats.totalTweets >= 3) return "Medium";
    return "Low";
  };

  const getOptimalPostTime = () => {
    const now = new Date();
    const hour = now.getHours();
    
    if (hour >= 9 && hour <= 11) return "Post Now (Peak Hours)";
    if (hour >= 13 && hour <= 15) return "Post Now (Good Time)";
    if (hour >= 19 && hour <= 21) return "Post Now (Evening Peak)";
    
    return "Next optimal: 9-11 AM or 1-3 PM EST";
  };

  const stats = getThreadStats();
  const engagementScore = getEngagementPrediction();
  const monetizationPotential = getMonetizationPotential();
  const optimalTime = getOptimalPostTime();

  return (
    <Card className="border-twitter-extra-light">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-twitter-dark">
          <BarChart className="w-5 h-5 text-blue-500" />
          Creator Analytics Preview
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Engagement Prediction */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium">Engagement Score</span>
            </div>
            <div className={`text-2xl font-bold ${
              engagementScore >= 80 ? "text-green-600" : 
              engagementScore >= 60 ? "text-yellow-600" : "text-red-600"
            }`}>
              {engagementScore}%
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-500" />
              <span className="text-sm font-medium">Monetization</span>
            </div>
            <Badge 
              variant={monetizationPotential === "High" ? "default" : 
                     monetizationPotential === "Medium" ? "secondary" : "outline"}
              className="text-sm"
            >
              {monetizationPotential} Potential
            </Badge>
          </div>
        </div>

        {/* Thread Stats */}
        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="text-center p-2 bg-twitter-background rounded">
            <div className="font-bold text-twitter-dark">{stats.totalTweets}</div>
            <div className="text-twitter-gray text-xs">Tweets</div>
          </div>
          <div className="text-center p-2 bg-twitter-background rounded">
            <div className="font-bold text-twitter-dark">{stats.avgCharsPerTweet}</div>
            <div className="text-twitter-gray text-xs">Avg Chars</div>
          </div>
          <div className="text-center p-2 bg-twitter-background rounded">
            <div className="font-bold text-twitter-dark">{stats.totalChars}</div>
            <div className="text-twitter-gray text-xs">Total Chars</div>
          </div>
        </div>

        {/* Engagement Elements */}
        <div className="space-y-2">
          <span className="text-sm font-medium text-twitter-gray">Engagement Elements</span>
          <div className="flex gap-2 flex-wrap">
            <Badge variant={stats.hasLinks ? "default" : "outline"} className="text-xs">
              <ExternalLink className="w-3 h-3 mr-1" />
              Links
            </Badge>
            <Badge variant={stats.hasMentions ? "default" : "outline"} className="text-xs">
              @
            </Badge>
            <Badge variant={stats.hasHashtags ? "default" : "outline"} className="text-xs">
              #
            </Badge>
          </div>
        </div>

        {/* Optimal Timing */}
        <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 text-blue-800 text-sm font-medium mb-1">
            <Eye className="w-4 h-4" />
            Timing Recommendation
          </div>
          <div className="text-blue-700 text-sm">{optimalTime}</div>
        </div>

        {/* Expected Performance */}
        <div className="space-y-3">
          <span className="text-sm font-medium text-twitter-gray">Projected Performance</span>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-red-500">
                <MessageCircle className="w-3 h-3" />
                <span className="font-medium">{Math.round(engagementScore * 0.8)}</span>
              </div>
              <div className="text-twitter-gray">Replies</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-green-500">
                <Repeat className="w-3 h-3" />
                <span className="font-medium">{Math.round(engagementScore * 1.2)}</span>
              </div>
              <div className="text-twitter-gray">Retweets</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-blue-500">
                <Users className="w-3 h-3" />
                <span className="font-medium">{Math.round(engagementScore * 0.5)}</span>
              </div>
              <div className="text-twitter-gray">Follows</div>
            </div>
          </div>
        </div>

        <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm">
          View Full Analytics (Premium)
        </Button>
      </CardContent>
    </Card>
  );
}