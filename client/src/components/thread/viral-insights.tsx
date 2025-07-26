import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Clock, Target, Lightbulb } from "lucide-react";

interface ViralInsightsProps {
  tweets: Array<{ content: string; characterCount: number }>;
}

export default function ViralInsights({ tweets }: ViralInsightsProps) {
  const analyzeThread = () => {
    const totalTweets = tweets.length;
    const avgCharacterCount = tweets.reduce((sum, tweet) => sum + tweet.characterCount, 0) / totalTweets;
    const hasNumbers = tweets.some(tweet => /\d+/.test(tweet.content));
    const hasEmojis = tweets.some(tweet => /[\u1F600-\u1F64F]|[\u1F300-\u1F5FF]|[\u1F680-\u1F6FF]|[\u1F1E0-\u1F1FF]/.test(tweet.content));
    const hasQuestionMarks = tweets.some(tweet => tweet.content.includes('?'));
    const hasHashtags = tweets.some(tweet => tweet.content.includes('#'));
    
    return {
      totalTweets,
      avgCharacterCount,
      hasNumbers,
      hasEmojis,
      hasQuestionMarks,
      hasHashtags
    };
  };

  const getViralScore = () => {
    const analysis = analyzeThread();
    let score = 0;
    
    // Optimal thread length (5-7 tweets)
    if (analysis.totalTweets >= 5 && analysis.totalTweets <= 7) score += 25;
    else if (analysis.totalTweets >= 3 && analysis.totalTweets <= 10) score += 15;
    
    // Good character count (not too short, not too long)
    if (analysis.avgCharacterCount >= 100 && analysis.avgCharacterCount <= 200) score += 20;
    else if (analysis.avgCharacterCount >= 80 && analysis.avgCharacterCount <= 240) score += 10;
    
    // Engagement elements
    if (analysis.hasNumbers) score += 15;
    if (analysis.hasEmojis) score += 10;
    if (analysis.hasQuestionMarks) score += 10;
    if (analysis.hasHashtags) score += 10;
    
    return Math.min(score, 100);
  };

  const getInsights = () => {
    const analysis = analyzeThread();
    const insights = [];
    
    if (analysis.totalTweets < 5) {
      insights.push({ type: "warning", text: "Consider adding more tweets. 5-7 tweets perform best for viral threads." });
    } else if (analysis.totalTweets > 10) {
      insights.push({ type: "warning", text: "Thread might be too long. Consider condensing to 7-10 tweets max." });
    }
    
    if (analysis.avgCharacterCount < 80) {
      insights.push({ type: "tip", text: "Tweets are quite short. Add more detail to provide value." });
    } else if (analysis.avgCharacterCount > 240) {
      insights.push({ type: "warning", text: "Tweets are getting long. Break into shorter, punchier statements." });
    }
    
    if (!analysis.hasNumbers) {
      insights.push({ type: "tip", text: "Add specific numbers or statistics to increase credibility." });
    }
    
    if (!analysis.hasEmojis) {
      insights.push({ type: "tip", text: "Emojis can increase engagement by up to 25%. Consider adding relevant ones." });
    }
    
    if (!analysis.hasQuestionMarks) {
      insights.push({ type: "tip", text: "Questions encourage replies and boost engagement." });
    }
    
    return insights;
  };

  const viralScore = getViralScore();
  const insights = getInsights();
  const analysis = analyzeThread();

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 80) return "default";
    if (score >= 60) return "secondary";
    return "destructive";
  };

  return (
    <Card className="border-twitter-extra-light">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-twitter-dark">
          <TrendingUp className="w-5 h-5 text-green-500" />
          Viral Potential Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-twitter-gray">Viral Score</span>
          <div className={`px-3 py-1 rounded-full text-lg font-bold ${getScoreColor(viralScore)} border`}>
            {viralScore}/100
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-twitter-gray">Thread Length:</span>
              <span className="font-medium">{analysis.totalTweets} tweets</span>
            </div>
            <div className="flex justify-between">
              <span className="text-twitter-gray">Avg Characters:</span>
              <span className="font-medium">{Math.round(analysis.avgCharacterCount)}</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-twitter-gray">Numbers:</span>
              <span className={analysis.hasNumbers ? "text-green-600" : "text-red-600"}>
                {analysis.hasNumbers ? "✓" : "✗"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-twitter-gray">Emojis:</span>
              <span className={analysis.hasEmojis ? "text-green-600" : "text-red-600"}>
                {analysis.hasEmojis ? "✓" : "✗"}
              </span>
            </div>
          </div>
        </div>

        {insights.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium text-twitter-gray">Optimization Tips</span>
            </div>
            <div className="space-y-2">
              {insights.map((insight, index) => (
                <div
                  key={index}
                  className={`text-xs p-2 rounded ${
                    insight.type === "warning"
                      ? "bg-yellow-50 text-yellow-800 border border-yellow-200"
                      : "bg-blue-50 text-blue-800 border border-blue-200"
                  }`}
                >
                  {insight.text}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="pt-2 border-t border-twitter-extra-light">
          <div className="flex items-center gap-2 text-xs text-twitter-gray">
            <Clock className="w-3 h-3" />
            <span>Best posting times: 9-11 AM & 7-9 PM EST</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-twitter-gray mt-1">
            <Target className="w-3 h-3" />
            <span>Engage with replies within first 30 minutes for maximum reach</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}