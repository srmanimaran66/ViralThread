import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, TrendingUp, Lightbulb, Target } from "lucide-react";

interface ContentIdea {
  id: string;
  topic: string;
  type: string;
  estimatedEngagement: number;
  bestTime: string;
  category: string;
}

const CONTENT_IDEAS: ContentIdea[] = [
  {
    id: "1",
    topic: "Behind the scenes of building {your_product}",
    type: "Story Thread",
    estimatedEngagement: 85,
    bestTime: "Tuesday 10 AM",
    category: "personal"
  },
  {
    id: "2", 
    topic: "5 productivity tools that changed my workflow",
    type: "List Thread",
    estimatedEngagement: 92,
    bestTime: "Wednesday 2 PM",
    category: "educational"
  },
  {
    id: "3",
    topic: "Controversial take: Why {industry_topic} is overrated",
    type: "Opinion Thread",
    estimatedEngagement: 88,
    bestTime: "Thursday 11 AM",
    category: "thought-leadership"
  },
  {
    id: "4",
    topic: "How I grew from 0 to {milestone} in {timeframe}",
    type: "Growth Story",
    estimatedEngagement: 95,
    bestTime: "Monday 9 AM",
    category: "inspiration"
  },
  {
    id: "5",
    topic: "Common {your_field} mistakes that cost me $X",
    type: "Mistake Thread",
    estimatedEngagement: 90,
    bestTime: "Friday 1 PM",
    category: "educational"
  },
  {
    id: "6",
    topic: "My daily routine that increased productivity by 300%",
    type: "Personal Thread",
    estimatedEngagement: 87,
    bestTime: "Monday 8 AM",
    category: "personal"
  },
  {
    id: "7",
    topic: "Thread: 10 Chrome extensions every creator needs",
    type: "List Thread",
    estimatedEngagement: 89,
    bestTime: "Tuesday 1 PM",
    category: "educational"
  },
  {
    id: "8",
    topic: "Why I quit my 6-figure job to become a creator",
    type: "Story Thread",
    estimatedEngagement: 94,
    bestTime: "Wednesday 9 AM",
    category: "inspiration"
  },
  {
    id: "9",
    topic: "Unpopular opinion: Social media breaks are overrated",
    type: "Opinion Thread",
    estimatedEngagement: 86,
    bestTime: "Thursday 2 PM",
    category: "thought-leadership"
  },
  {
    id: "10",
    topic: "7 psychological triggers that make content go viral",
    type: "Educational Thread",
    estimatedEngagement: 91,
    bestTime: "Friday 10 AM",
    category: "educational"
  },
  {
    id: "11",
    topic: "My biggest business failure and what it taught me",
    type: "Lesson Thread",
    estimatedEngagement: 88,
    bestTime: "Monday 11 AM",
    category: "personal"
  },
  {
    id: "12",
    topic: "The content creation tools I can't live without",
    type: "Resource Thread",
    estimatedEngagement: 85,
    bestTime: "Tuesday 3 PM",
    category: "educational"
  },
  {
    id: "13",
    topic: "Here's how I built a $10k/month newsletter",
    type: "Case Study",
    estimatedEngagement: 96,
    bestTime: "Wednesday 10 AM",
    category: "inspiration"
  },
  {
    id: "14",
    topic: "Thread: Books that changed my entrepreneurial mindset",
    type: "Recommendation Thread",
    estimatedEngagement: 84,
    bestTime: "Thursday 4 PM",
    category: "educational"
  },
  {
    id: "15",
    topic: "Why most creators burn out (and how to avoid it)",
    type: "Problem-Solution Thread",
    estimatedEngagement: 89,
    bestTime: "Friday 2 PM",
    category: "thought-leadership"
  }
];

const OPTIMAL_TIMES = [
  { day: "Monday", times: ["9-11 AM", "7-9 PM"], performance: "high" },
  { day: "Tuesday", times: ["9-11 AM", "1-3 PM"], performance: "peak" },
  { day: "Wednesday", times: ["10 AM-12 PM", "2-4 PM"], performance: "peak" },
  { day: "Thursday", times: ["9-11 AM", "1-3 PM"], performance: "high" },
  { day: "Friday", times: ["9-11 AM", "12-2 PM"], performance: "medium" },
  { day: "Saturday", times: ["10 AM-12 PM"], performance: "low" },
  { day: "Sunday", times: ["2-4 PM", "7-9 PM"], performance: "medium" }
];

interface ContentCalendarProps {
  onIdeaSelected: (idea: string) => void;
}

export default function ContentCalendar({ onIdeaSelected }: ContentCalendarProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredIdeas = selectedCategory === "all" 
    ? CONTENT_IDEAS 
    : CONTENT_IDEAS.filter(idea => idea.category === selectedCategory);

  const getEngagementColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 80) return "text-yellow-600";
    return "text-orange-600";
  };

  const getPerformanceColor = (performance: string) => {
    if (performance === "peak") return "bg-green-100 text-green-800";
    if (performance === "high") return "bg-blue-100 text-blue-800";
    if (performance === "medium") return "bg-yellow-100 text-yellow-800";
    return "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      {/* Content Ideas */}
      <Card className="border-twitter-extra-light">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-twitter-dark">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            Viral Content Ideas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            <Button
              size="sm"
              variant={selectedCategory === "all" ? "default" : "outline"}
              onClick={() => setSelectedCategory("all")}
            >
              All
            </Button>
            <Button
              size="sm"
              variant={selectedCategory === "personal" ? "default" : "outline"}
              onClick={() => setSelectedCategory("personal")}
            >
              Personal
            </Button>
            <Button
              size="sm"
              variant={selectedCategory === "educational" ? "default" : "outline"}
              onClick={() => setSelectedCategory("educational")}
            >
              Educational
            </Button>
            <Button
              size="sm"
              variant={selectedCategory === "thought-leadership" ? "default" : "outline"}
              onClick={() => setSelectedCategory("thought-leadership")}
            >
              Opinion
            </Button>
            <Button
              size="sm"
              variant={selectedCategory === "inspiration" ? "default" : "outline"}
              onClick={() => setSelectedCategory("inspiration")}
            >
              Inspiration
            </Button>
          </div>

          <div className="max-h-96 overflow-y-auto space-y-3">
            {filteredIdeas.map((idea) => (
              <div
                key={idea.id}
                className="p-3 border border-twitter-extra-light rounded-lg hover:bg-twitter-background cursor-pointer transition-colors"
                onClick={() => onIdeaSelected(idea.topic)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="font-medium text-twitter-dark text-sm mb-1">
                      {idea.topic}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {idea.type}
                      </Badge>
                      <span className={`text-xs font-medium ${getEngagementColor(idea.estimatedEngagement)}`}>
                        {idea.estimatedEngagement}% engagement
                      </span>
                    </div>
                  </div>
                  <div className="text-xs text-twitter-gray">
                    {idea.bestTime}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 text-center">
            <div className="text-sm text-twitter-gray">
              Showing {filteredIdeas.length} of {CONTENT_IDEAS.length} viral content ideas
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Optimal Posting Times */}
      <Card className="border-twitter-extra-light">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-twitter-dark">
            <Clock className="w-5 h-5 text-blue-500" />
            Optimal Posting Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {OPTIMAL_TIMES.map((schedule) => (
              <div key={schedule.day} className="flex items-center justify-between">
                <div className="font-medium text-twitter-dark">{schedule.day}</div>
                <div className="flex items-center gap-2">
                  <div className="text-sm text-twitter-gray">
                    {schedule.times.join(", ")}
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getPerformanceColor(schedule.performance)}`}
                  >
                    {schedule.performance}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 text-blue-800 text-sm font-medium mb-1">
              <Target className="w-4 h-4" />
              Pro Tip
            </div>
            <div className="text-blue-700 text-sm">
              Tuesday-Thursday 9-11 AM EST shows highest engagement rates. 
              Avoid weekends unless targeting global audiences.
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Performance Trends */}
      <Card className="border-twitter-extra-light">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-twitter-dark">
            <TrendingUp className="w-5 h-5 text-green-500" />
            Weekly Trends
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="text-center p-2 bg-green-50 rounded border border-green-200">
              <div className="font-bold text-green-600">📈 Monday</div>
              <div className="text-green-700 text-xs">Motivational content</div>
            </div>
            <div className="text-center p-2 bg-blue-50 rounded border border-blue-200">
              <div className="font-bold text-blue-600">🎯 Wed</div>
              <div className="text-blue-700 text-xs">Educational threads</div>
            </div>
            <div className="text-center p-2 bg-purple-50 rounded border border-purple-200">
              <div className="font-bold text-purple-600">💡 Friday</div>
              <div className="text-purple-700 text-xs">Lessons & tips</div>
            </div>
          </div>

          <div className="text-xs text-twitter-gray space-y-1">
            <div>• Monday: New week motivation performs +40% better</div>
            <div>• Wednesday: Peak engagement for educational content</div>
            <div>• Friday: Reflection and lesson threads trending</div>
            <div>• Weekend: Lower engagement, use for personal stories</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}