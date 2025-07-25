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
}

export default function ThreadComposer({ tweets, onTweetsChange }: ThreadComposerProps) {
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

    if (active.id !== over.id) {
      const oldIndex = tweets.findIndex((tweet) => tweet.id === active.id);
      const newIndex = tweets.findIndex((tweet) => tweet.id === over.id);

      const reorderedTweets = arrayMove(tweets, oldIndex, newIndex).map(
        (tweet, index) => ({ ...tweet, position: index })
      );

      onTweetsChange(reorderedTweets);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6">
      <div className="max-w-2xl mx-auto space-y-4">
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
          className="w-full border-2 border-dashed border-twitter-extra-light hover:border-twitter-blue hover:bg-twitter-background text-twitter-gray hover:text-twitter-blue transition-colors h-16"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add another tweet
        </Button>
      </div>
    </div>
  );
}
