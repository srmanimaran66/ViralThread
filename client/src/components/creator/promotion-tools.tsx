import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Megaphone, Copy, Calendar, DollarSign, Target, 
  Link, Users, Zap, Gift, Mail, Share2 
} from "lucide-react";

interface PromotionToolsProps {
  onPromotionGenerated: (content: string, type: string) => void;
}

const PROMOTION_TEMPLATES = {
  "product_launch": {
    title: "Product Launch",
    template: "🚀 Just launched {product}! After {time_period} of hard work, I'm excited to share {key_benefit}. Early bird pricing: {price}. Get it here: {link}",
    fields: ["product", "time_period", "key_benefit", "price", "link"]
  },
  "course_promotion": {
    title: "Course/Education",
    template: "📚 New course alert: '{course_name}' Learn {skill} in {duration}. Perfect for {target_audience}. Use code {discount_code} for {discount}% off. Enroll now: {link}",
    fields: ["course_name", "skill", "duration", "target_audience", "discount_code", "discount", "link"]
  },
  "service_offer": {
    title: "Service Offer",
    template: "💼 Taking on {number} new {service_type} clients this month. Specializing in {specialty}. Results include: {results}. DM me or book a call: {link}",
    fields: ["number", "service_type", "specialty", "results", "link"]
  },
  "newsletter_signup": {
    title: "Newsletter Growth",
    template: "📧 {subscriber_count}+ people get my weekly {newsletter_topic} insights. Join them for: ✓ {benefit_1} ✓ {benefit_2} ✓ {benefit_3} Subscribe: {link}",
    fields: ["subscriber_count", "newsletter_topic", "benefit_1", "benefit_2", "benefit_3", "link"]
  },
  "affiliate_promo": {
    title: "Affiliate Marketing",
    template: "🔥 Been using {product} for {time_period} and it's been a game-changer for {use_case}. {specific_result}. Get {discount}% off with my link: {affiliate_link}",
    fields: ["product", "time_period", "use_case", "specific_result", "discount", "affiliate_link"]
  },
  "event_promotion": {
    title: "Event Promotion",
    template: "🎯 {event_name} is happening {date}! Join {expected_attendees}+ {target_audience} for {main_topic}. Speakers: {speakers}. Register: {link}",
    fields: ["event_name", "date", "expected_attendees", "target_audience", "main_topic", "speakers", "link"]
  }
};

const CTA_FRAMEWORKS = {
  "urgency": "Limited time offer - only {time_left} left!",
  "social_proof": "Join {number}+ successful {user_type}",
  "curiosity": "The secret {target_audience} don't want you to know",
  "benefit": "Get {specific_benefit} in just {timeframe}",
  "risk_reversal": "{money_back_guarantee} guarantee - zero risk",
  "exclusivity": "Exclusive access for the first {number} people"
};

export default function PromotionTools({ onPromotionGenerated }: PromotionToolsProps) {
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [templateFields, setTemplateFields] = useState<Record<string, string>>({});
  const [generatedContent, setGeneratedContent] = useState("");
  const [ctaType, setCtaType] = useState("");
  const [ctaFields, setCtaFields] = useState<Record<string, string>>({});

  const handleFieldChange = (field: string, value: string) => {
    setTemplateFields(prev => ({ ...prev, [field]: value }));
  };

  const handleCtaFieldChange = (field: string, value: string) => {
    setCtaFields(prev => ({ ...prev, [field]: value }));
  };

  const generatePromotion = () => {
    if (!selectedTemplate) return;
    
    const template = PROMOTION_TEMPLATES[selectedTemplate as keyof typeof PROMOTION_TEMPLATES];
    let content = template.template;
    
    // Replace placeholders with actual values
    template.fields.forEach(field => {
      const value = templateFields[field] || `[${field}]`;
      content = content.replace(new RegExp(`{${field}}`, 'g'), value);
    });
    
    setGeneratedContent(content);
  };

  const generateCTA = () => {
    if (!ctaType) return;
    
    let cta = CTA_FRAMEWORKS[ctaType as keyof typeof CTA_FRAMEWORKS];
    
    // Replace CTA placeholders
    Object.entries(ctaFields).forEach(([field, value]) => {
      cta = cta.replace(new RegExp(`{${field}}`, 'g'), value || `[${field}]`);
    });
    
    return cta;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const getRequiredCtaFields = () => {
    if (!ctaType) return [];
    const cta = CTA_FRAMEWORKS[ctaType as keyof typeof CTA_FRAMEWORKS];
    const matches = cta.match(/{([^}]+)}/g);
    return matches ? matches.map(match => match.slice(1, -1)) : [];
  };

  return (
    <Card className="border-twitter-extra-light">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-twitter-dark">
          <Megaphone className="w-5 h-5 text-orange-500" />
          Creator Promotion Suite
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="templates" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="templates">Promo Templates</TabsTrigger>
            <TabsTrigger value="cta">CTA Builder</TabsTrigger>
            <TabsTrigger value="metrics">Growth Tools</TabsTrigger>
          </TabsList>
          
          <TabsContent value="templates" className="space-y-4">
            <div>
              <label className="text-sm font-medium text-twitter-gray mb-2 block">
                Promotion Type
              </label>
              <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                <SelectTrigger className="border-twitter-extra-light">
                  <SelectValue placeholder="Choose promotion type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PROMOTION_TEMPLATES).map(([key, template]) => (
                    <SelectItem key={key} value={key}>
                      {template.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedTemplate && (
              <div className="space-y-3">
                <label className="text-sm font-medium text-twitter-gray">
                  Fill in details:
                </label>
                {PROMOTION_TEMPLATES[selectedTemplate as keyof typeof PROMOTION_TEMPLATES].fields.map(field => (
                  <Input
                    key={field}
                    placeholder={field.replace(/_/g, ' ')}
                    value={templateFields[field] || ""}
                    onChange={(e) => handleFieldChange(field, e.target.value)}
                    className="border-twitter-extra-light"
                  />
                ))}
                <Button
                  onClick={generatePromotion}
                  className="bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Generate Promotion
                </Button>
              </div>
            )}

            {generatedContent && (
              <div className="space-y-2">
                <label className="text-sm font-medium text-twitter-gray">Generated Promotion:</label>
                <div className="relative">
                  <Textarea
                    value={generatedContent}
                    onChange={(e) => setGeneratedContent(e.target.value)}
                    className="border-twitter-extra-light min-h-[100px]"
                  />
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-1 right-1"
                    onClick={() => {
                      copyToClipboard(generatedContent);
                      onPromotionGenerated(generatedContent, "promotion");
                    }}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="cta" className="space-y-4">
            <div>
              <label className="text-sm font-medium text-twitter-gray mb-2 block">
                CTA Strategy
              </label>
              <Select value={ctaType} onValueChange={setCtaType}>
                <SelectTrigger className="border-twitter-extra-light">
                  <SelectValue placeholder="Choose CTA type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="urgency">⏰ Urgency & Scarcity</SelectItem>
                  <SelectItem value="social_proof">👥 Social Proof</SelectItem>
                  <SelectItem value="curiosity">🔍 Curiosity Gap</SelectItem>
                  <SelectItem value="benefit">🎯 Clear Benefit</SelectItem>
                  <SelectItem value="risk_reversal">🛡️ Risk Reversal</SelectItem>
                  <SelectItem value="exclusivity">⭐ Exclusivity</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {ctaType && (
              <div className="space-y-3">
                <label className="text-sm font-medium text-twitter-gray">
                  CTA Fields:
                </label>
                {getRequiredCtaFields().map(field => (
                  <Input
                    key={field}
                    placeholder={field.replace(/_/g, ' ')}
                    value={ctaFields[field] || ""}
                    onChange={(e) => handleCtaFieldChange(field, e.target.value)}
                    className="border-twitter-extra-light"
                  />
                ))}
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="text-sm text-blue-800 font-medium">Preview:</div>
                  <div className="text-sm text-blue-700 mt-1">{generateCTA()}</div>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="metrics" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card className="p-3">
                <div className="flex items-center gap-2 text-green-600 mb-2">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-sm font-medium">Monetization</span>
                </div>
                <div className="text-xs text-twitter-gray space-y-1">
                  <div>• X Premium required for revenue share</div>
                  <div>• 500+ followers needed</div>
                  <div>• Focus on verified user engagement</div>
                </div>
              </Card>

              <Card className="p-3">
                <div className="flex items-center gap-2 text-blue-600 mb-2">
                  <Target className="w-4 h-4" />
                  <span className="text-sm font-medium">Growth</span>
                </div>
                <div className="text-xs text-twitter-gray space-y-1">
                  <div>• Post 1-5 times daily</div>
                  <div>• Engage within 30 minutes</div>
                  <div>• Use video content</div>
                </div>
              </Card>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-purple-500" />
                <span className="text-sm font-medium text-twitter-gray">Cross-Platform Strategy</span>
              </div>
              <div className="grid grid-cols-1 gap-2 text-xs">
                <Badge variant="outline" className="justify-start p-2">
                  📱 Repurpose threads → LinkedIn articles
                </Badge>
                <Badge variant="outline" className="justify-start p-2">
                  📧 Convert threads → newsletter content
                </Badge>
                <Badge variant="outline" className="justify-start p-2">
                  🎥 Thread highlights → short videos
                </Badge>
              </div>
            </div>

            <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
              <Gift className="w-4 h-4 mr-2" />
              Access Premium Creator Tools
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}