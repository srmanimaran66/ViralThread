import { useState } from "react";
import TweetCard from "./tweet-card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";

interface Tweet {
  id: string;
  content: string;
  position: number;
  characterCount: number;
}

interface ThreadComposerProps {
  tweets: Tweet[];
  onTweetsChange: (tweets: Tweet[]) => void;
  isGenerating?: boolean;
}

export default function ThreadComposer({ tweets, onTweetsChange, isGenerating = false }: ThreadComposerProps) {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const addTweet = () => {
    const newTweet: Tweet = {
      id: `tweet-${Date.now()}`,
      content: "",
      position: tweets.length,
      characterCount: 0,
    };
    onTweetsChange([...tweets, newTweet]);
  };

  const updateTweet = (id: string, content: string) => {
    const updatedTweets = tweets.map((tweet) =>
      tweet.id === id
        ? { ...tweet, content, characterCount: content.length }
        : tweet
    );
    onTweetsChange(updatedTweets);
  };

  const deleteTweet = (id: string) => {
    if (tweets.length <= 1) return; // Don't allow deleting the last tweet
    const filteredTweets = tweets.filter((tweet) => tweet.id !== id);
    const reorderedTweets = filteredTweets.map((tweet, index) => ({
      ...tweet,
      position: index,
    }));
    onTweetsChange(reorderedTweets);
  };

  const duplicateTweet = (id: string) => {
    const tweetToDuplicate = tweets.find((tweet) => tweet.id === id);
    if (!tweetToDuplicate) return;

    const duplicatedTweet: Tweet = {
      ...tweetToDuplicate,
      id: `tweet-${Date.now()}`,
      position: tweetToDuplicate.position + 1,
    };

    const updatedTweets = [
      ...tweets.slice(0, tweetToDuplicate.position + 1),
      duplicatedTweet,
      ...tweets.slice(tweetToDuplicate.position + 1),
    ].map((tweet, index) => ({ ...tweet, position: index }));

    onTweetsChange(updatedTweets);
  };

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    // Guard against null over (dropping outside sortable area)
    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = tweets.findIndex((tweet) => tweet.id === active.id);
    const newIndex = tweets.findIndex((tweet) => tweet.id === over.id);

    const reorderedTweets = arrayMove(tweets, oldIndex, newIndex).map(
      (tweet, index) => ({ ...tweet, position: index })
    );

    onTweetsChange(reorderedTweets);
  };

  return (
    <div className="h-full overflow-y-auto px-6 py-6 relative">
      {/* Enhanced AI Generation Loading Overlay */}
      {isGenerating && (
        <div className="absolute inset-0 bg-white bg-opacity-95 backdrop-blur-sm z-10 flex items-center justify-center">
          <div className="text-center max-w-md mx-auto px-6">
            <div className="relative mb-6">
              {/* Main spinner */}
              <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto"></div>
              {/* Inner glow effect */}
              <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-purple-400 rounded-full animate-spin mx-auto opacity-60" style={{ animationDuration: '0.8s' }}></div>
            </div>
            
            <div className="space-y-3">
              <h3 className="text-lg font-semibold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ✨ AI is crafting your thread
              </h3>
              <div className="space-y-2">
                <p className="text-gray-600 font-medium">Analyzing your prompt...</p>
                <div className="flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <p className="text-sm text-gray-500">This usually takes 10-30 seconds</p>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="max-w-2xl mx-auto space-y-4">
        {tweets.length === 1 && tweets[0].content === "" ? (
          // Empty state when no content
          <div className="text-center py-12 px-6">
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🧵</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Ready to craft your thread?</h3>
            <p className="text-gray-600 mb-4 max-w-md mx-auto">
              Start typing your first tweet below, try our demo thread, or use AI to generate content from your ideas.
            </p>
            <div className="flex flex-col space-y-2 text-sm text-gray-500">
              <div className="flex items-center justify-center space-x-2">
                <span>💡</span>
                <span>Try the "Templates" button for inspiration</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <span>✨</span>
                <span>Use AI to generate threads automatically</span>
              </div>
            </div>
          </div>
        ) : null}

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={tweets.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tweets.map((tweet, index) => (
              <TweetCard
                key={tweet.id}
                tweet={tweet}
                index={index}
                totalTweets={tweets.length}
                onUpdate={(content) => updateTweet(tweet.id, content)}
                onDelete={() => deleteTweet(tweet.id)}
                onDuplicate={() => duplicateTweet(tweet.id)}
              />
            ))}
          </SortableContext>
        </DndContext>

        <Button
          onClick={addTweet}
          variant="outline"
          className="w-full border-2 border-dashed border-twitter-blue hover:border-twitter-blue hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 text-twitter-blue hover:text-twitter-blue transition-all duration-200 h-16 text-base font-medium shadow-sm hover:shadow-md group"
          data-testid="button-add-tweet"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
          Add another tweet
        </Button>

        {/* Floating Action Button - Hidden during AI generation */}
        {!isGenerating && (
          <Button
            onClick={addTweet}
            className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 z-40 border-0 group"
            data-testid="button-add-tweet-fab"
            aria-label="Add another tweet"
          >
            <Plus className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </Button>
        )}
      </div>
    </div>
  );
}
