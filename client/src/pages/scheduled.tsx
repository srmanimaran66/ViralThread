import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, Edit, Trash2, Calendar } from "lucide-react";
import type { ThreadWithTweets } from "@shared/schema";

export default function Scheduled() {
  const { data: scheduledThreads, isLoading } = useQuery<ThreadWithTweets[]>({
    queryKey: ["/api/threads/status/scheduled"],
  });

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="border-b border-twitter-extra-light px-6 py-4">
          <h2 className="text-xl font-bold text-twitter-dark">Scheduled</h2>
          <p className="text-twitter-gray">Your scheduled threads</p>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <div className="grid gap-4">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white border border-twitter-extra-light rounded-xl p-6 animate-pulse">
                <div className="h-4 bg-twitter-extra-light rounded mb-2"></div>
                <div className="h-3 bg-twitter-extra-light rounded w-2/3 mb-4"></div>
                <div className="h-3 bg-twitter-extra-light rounded w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!scheduledThreads || scheduledThreads.length === 0) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="border-b border-twitter-extra-light px-6 py-4">
          <h2 className="text-xl font-bold text-twitter-dark">Scheduled</h2>
          <p className="text-twitter-gray">Your scheduled threads</p>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <Clock className="w-16 h-16 text-twitter-light-gray mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-twitter-dark mb-2">No scheduled threads</h3>
            <p className="text-twitter-gray">Schedule a thread to see it here</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b border-twitter-extra-light px-6 py-4">
        <h2 className="text-xl font-bold text-twitter-dark">Scheduled</h2>
        <p className="text-twitter-gray">Your scheduled threads</p>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="grid gap-4">
          {scheduledThreads.map((thread) => (
            <Card key={thread.id} className="border-twitter-extra-light hover:shadow-md transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-twitter-dark text-lg">
                      {thread.title || "Untitled Thread"}
                    </CardTitle>
                    <div className="flex items-center space-x-4 text-sm text-twitter-gray mt-1">
                      <span>{thread.tweets.length} tweets</span>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>
                          {thread.scheduledAt ? new Date(thread.scheduledAt).toLocaleString() : "No date set"}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button size="sm" variant="outline" className="border-twitter-extra-light">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="border-twitter-extra-light hover:border-red-300 hover:text-red-600">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-twitter-dark text-sm leading-relaxed">
                  {thread.tweets[0]?.content.slice(0, 150)}
                  {thread.tweets[0]?.content.length > 150 && "..."}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-twitter-gray">
                    <Clock className="w-4 h-4" />
                    <span>
                      Scheduled for {thread.scheduledAt ? new Date(thread.scheduledAt).toLocaleDateString() : "Unknown"}
                    </span>
                  </div>
                  <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                    Pending
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
