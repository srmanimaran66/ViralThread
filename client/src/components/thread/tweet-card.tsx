import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Copy, GripVertical, Trash2, Image, BarChart3, Smile } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Tweet {
  id: string;
  content: string;
  position: number;
  characterCount: number;
}

interface TweetCardProps {
  tweet: Tweet;
  index: number;
  totalTweets: number;
  onUpdate: (content: string) => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

export default function TweetCard({
  tweet,
  index,
  totalTweets,
  onUpdate,
  onDelete,
  onDuplicate,
}: TweetCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: tweet.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [tweet.content]);

  const getCharacterColor = () => {
    if (tweet.characterCount > 260) return "text-red-500";
    if (tweet.characterCount > 240) return "text-yellow-500";
    return "text-twitter-gray";
  };

  const getProgressColor = () => {
    if (tweet.characterCount > 260) return "#E0245E";
    if (tweet.characterCount > 240) return "#FFAD1F";
    return "#1DA1F2";
  };

  const progressPercentage = Math.min(tweet.characterCount / 280, 1);
  const circumference = 2 * Math.PI * 10;
  const strokeDashoffset = circumference * (1 - progressPercentage);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border border-twitter-extra-light rounded-xl p-4 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start space-x-3">
        {/* Drag Handle */}
        <div 
          className="flex flex-col items-center group cursor-move hover:bg-gray-100 rounded-lg p-1 transition-colors"
          {...attributes}
          {...listeners}
        >
          <div className="w-6 h-6 bg-twitter-blue text-white rounded-full flex items-center justify-center text-xs font-medium group-hover:bg-blue-600 transition-colors">
            {index + 1}
          </div>
          <div className="mt-1 text-gray-400 group-hover:text-gray-600 transition-colors">
            <GripVertical className="w-3 h-3" />
          </div>
          {index < totalTweets - 1 && (
            <div className="w-0.5 h-6 bg-twitter-extra-light mt-1"></div>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-twitter-gray">
                Tweet {index + 1} of thread
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="ghost"
                onClick={onDuplicate}
                className="text-twitter-gray hover:text-twitter-blue h-8 w-8 p-0"
                data-testid="button-duplicate-tweet"
              >
                <Copy className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={onDelete}
                disabled={totalTweets <= 1}
                className="text-twitter-gray hover:text-red-500 h-8 w-8 p-0 disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-delete-tweet"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <Textarea
            ref={textareaRef}
            value={tweet.content}
            onChange={(e) => {
              onUpdate(e.target.value);
              adjustTextareaHeight();
            }}
            placeholder={index === 0 ? "Start your thread with a compelling hook that grabs attention..." : "Continue your thread with the next point or idea..."}
            className="w-full min-h-[80px] resize-none border-none outline-none text-twitter-dark text-lg leading-relaxed p-0 focus:ring-0 focus:border-none"
            maxLength={280}
            style={{ overflow: "hidden" }}
          />
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-twitter-extra-light">
            <div className="flex items-center space-x-4 text-twitter-gray">
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:text-twitter-blue">
                <Image className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:text-twitter-blue">
                <BarChart3 className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="ghost" className="h-8 w-8 p-0 hover:text-twitter-blue">
                <Smile className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex items-center space-x-3">
              <div className="text-sm">
                <span className={`font-medium ${getCharacterColor()}`}>
                  {280 - tweet.characterCount}
                </span>
                <span className="text-twitter-gray ml-1">left</span>
              </div>
              <div className="w-8 h-8 flex items-center justify-center">
                <svg className="w-6 h-6 transform -rotate-90">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="#E1E8ED"
                    strokeWidth="2"
                    fill="none"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke={getProgressColor()}
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
