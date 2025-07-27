import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, MapPin, Clock, Smartphone, TrendingUp } from "lucide-react";

interface AudienceInsightsProps {
  tweets: Array<{ content: string; characterCount: number }>;
}

export default function AudienceInsights({ tweets }: AudienceInsightsProps) {
  // Simulate audience data based on content analysis
  const analyzeAudience = () => {
    const totalContent = tweets.map(t => t.content).join(' ').toLowerCase();
    
    // Detect likely audience based on keywords
    const techKeywords = ['code', 'ai', 'tech', 'software', 'programming', 'app'];
    const businessKeywords = ['business', 'startup', 'entrepreneur', 'marketing', 'sales'];
    const creatorKeywords = ['content', 'creator', 'social', 'growth', 'audience'];
    
    const techScore = techKeywords.filter(k => totalContent.includes(k)).length;
    const businessScore = businessKeywords.filter(k => totalContent.includes(k)).length;
    const creatorScore = creatorKeywords.filter(k => totalContent.includes(k)).length;
    
    let primaryAudience = "General";
    let audienceDescription = "Broad audience interested in personal development";
    
    if (techScore > businessScore && techScore > creatorScore) {
      primaryAudience = "Tech Community";
      audienceDescription = "Developers, designers, and tech professionals";
    } else if (businessScore > creatorScore) {
      primaryAudience = "Business Community";
      audienceDescription = "Entrepreneurs, marketers, and business leaders";
    } else if (creatorScore > 0) {
      primaryAudience = "Creator Community";
      audienceDescription = "Content creators, influencers, and social media professionals";
    }
    
    return { primaryAudience, audienceDescription };
  };

  const audience = analyzeAudience();

  // Mock data based on typical Twitter demographics for different audiences
  const getAudienceData = () => {
    switch (audience.primaryAudience) {
      case "Tech Community":
        return {
          demographics: {
            "25-34": 35,
            "35-44": 30,
            "18-24": 20,
            "45+": 15
          },
          locations: {
            "United States": 40,
            "Europe": 25,
            "Asia": 20,
            "Other": 15
          },
          interests: ["Programming", "AI/ML", "Startups", "Open Source", "Design"],
          peakHours: ["9-11 AM EST", "1-3 PM EST", "7-9 PM EST"],
          devices: { mobile: 65, desktop: 35 }
        };
      case "Business Community":
        return {
          demographics: {
            "35-44": 40,
            "25-34": 30,
            "45+": 20,
            "18-24": 10
          },
          locations: {
            "United States": 45,
            "Europe": 30,
            "Asia": 15,
            "Other": 10
          },
          interests: ["Entrepreneurship", "Marketing", "Leadership", "Finance", "Productivity"],
          peakHours: ["8-10 AM EST", "12-2 PM EST", "6-8 PM EST"],
          devices: { mobile: 70, desktop: 30 }
        };
      case "Creator Community":
        return {
          demographics: {
            "18-24": 35,
            "25-34": 40,
            "35-44": 20,
            "45+": 5
          },
          locations: {
            "United States": 50,
            "Europe": 20,
            "Asia": 15,
            "Other": 15
          },
          interests: ["Social Media", "Content Creation", "Branding", "Growth Hacking", "Video"],
          peakHours: ["10 AM-12 PM EST", "2-4 PM EST", "8-10 PM EST"],
          devices: { mobile: 80, desktop: 20 }
        };
      default:
        return {
          demographics: {
            "25-34": 30,
            "18-24": 25,
            "35-44": 25,
            "45+": 20
          },
          locations: {
            "United States": 35,
            "Europe": 25,
            "Asia": 20,
            "Other": 20
          },
          interests: ["Lifestyle", "Personal Development", "News", "Entertainment", "Health"],
          peakHours: ["9-11 AM EST", "1-3 PM EST", "7-9 PM EST"],
          devices: { mobile: 75, desktop: 25 }
        };
    }
  };

  const data = getAudienceData();

  return (
    <div className="space-y-6">
      {/* Primary Audience */}
      <Card className="border-twitter-extra-light">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-twitter-dark">
            <Users className="w-5 h-5 text-blue-500" />
            Audience Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-twitter-gray">Primary Audience</span>
              <Badge variant="default" className="bg-blue-500">
                {audience.primaryAudience}
              </Badge>
            </div>
            <p className="text-sm text-twitter-gray">{audience.audienceDescription}</p>
          </div>

          <div>
            <span className="text-sm font-medium text-twitter-gray mb-3 block">Top Interests</span>
            <div className="flex flex-wrap gap-2">
              {data.interests.map((interest, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Demographics */}
      <Card className="border-twitter-extra-light">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-twitter-dark">
            <TrendingUp className="w-5 h-5 text-green-500" />
            Demographics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <span className="text-sm font-medium text-twitter-gray mb-3 block">Age Distribution</span>
            <div className="space-y-2">
              {Object.entries(data.demographics).map(([age, percentage]) => (
                <div key={age} className="flex items-center gap-3">
                  <span className="text-sm text-twitter-gray w-12">{age}</span>
                  <Progress value={percentage} className="flex-1 h-2" />
                  <span className="text-sm font-medium w-8">{percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-sm font-medium text-twitter-gray mb-3 block">Geographic Distribution</span>
            <div className="space-y-2">
              {Object.entries(data.locations).map(([location, percentage]) => (
                <div key={location} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-twitter-gray" />
                    <span className="text-sm text-twitter-gray">{location}</span>
                  </div>
                  <span className="text-sm font-medium">{percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Engagement Patterns */}
      <Card className="border-twitter-extra-light">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-twitter-dark">
            <Clock className="w-5 h-5 text-purple-500" />
            Engagement Patterns
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <span className="text-sm font-medium text-twitter-gray mb-2 block">Peak Activity Times</span>
            <div className="grid grid-cols-1 gap-2">
              {data.peakHours.map((time, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-twitter-background rounded">
                  <span className="text-sm text-twitter-dark">{time}</span>
                  <Badge variant="outline" className="text-xs">
                    High Activity
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-sm font-medium text-twitter-gray mb-3 block">Device Usage</span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-twitter-gray" />
                <span className="text-sm text-twitter-gray">Mobile: {data.devices.mobile}%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-twitter-gray rounded-sm"></div>
                <span className="text-sm text-twitter-gray">Desktop: {data.devices.desktop}%</span>
              </div>
            </div>
            <div className="mt-2">
              <Progress value={data.devices.mobile} className="h-2" />
            </div>
          </div>

          <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="text-sm text-yellow-800 font-medium mb-1">Optimization Tip</div>
            <div className="text-sm text-yellow-700">
              {data.devices.mobile > 70 
                ? "Your audience is primarily mobile - keep tweets concise and use visual elements"
                : "Desktop users prefer longer-form content - detailed threads perform well"
              }
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}