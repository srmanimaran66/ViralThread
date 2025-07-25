import { Link, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Edit3, FileText, Clock, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { ThreadWithTweets, User } from "@shared/schema";

export default function Sidebar() {
  const [location] = useLocation();
  
  const { data: user } = useQuery<User>({
    queryKey: ["/api/user"],
  });

  const { data: drafts } = useQuery<ThreadWithTweets[]>({
    queryKey: ["/api/threads/status/draft"],
  });

  const { data: scheduled } = useQuery<ThreadWithTweets[]>({
    queryKey: ["/api/threads/status/scheduled"],
  });

  const navigation = [
    {
      name: "Compose",
      href: "/",
      icon: Edit3,
      current: location === "/" || location === "/compose",
    },
    {
      name: "Drafts",
      href: "/drafts",
      icon: FileText,
      current: location === "/drafts",
      count: drafts?.length || 0,
    },
    {
      name: "Scheduled",
      href: "/scheduled",
      icon: Clock,
      current: location === "/scheduled",
      count: scheduled?.length || 0,
    },
    {
      name: "Analytics",
      href: "/analytics",
      icon: BarChart3,
      current: location === "/analytics",
    },
  ];

  return (
    <div className="w-64 bg-white border-r border-twitter-extra-light flex-shrink-0">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-8 h-8 bg-twitter-blue rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-twitter-dark">ThreadCraft</h1>
        </div>
        
        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.name} href={item.href}>
                <div
                  className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    item.current
                      ? "bg-twitter-blue bg-opacity-10 text-twitter-blue"
                      : "text-twitter-gray hover:bg-twitter-background"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className={item.current ? "font-medium" : ""}>{item.name}</span>
                  {item.count !== undefined && item.count > 0 && (
                    <Badge 
                      className={`ml-auto text-xs ${
                        item.current 
                          ? "bg-twitter-blue text-white" 
                          : "bg-twitter-light-gray text-white"
                      }`}
                    >
                      {item.count}
                    </Badge>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
        
        <div className="mt-8 pt-8 border-t border-twitter-extra-light">
          <div className="flex items-center space-x-3 px-3 py-2">
            <div className="w-8 h-8 bg-twitter-blue rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">
                {user?.initials || "JD"}
              </span>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-twitter-dark">
                {user?.name || "John Doe"}
              </div>
              <div className="text-xs text-twitter-gray">
                {user?.handle || "@johndoe"}
              </div>
            </div>
            <button className="text-twitter-gray hover:text-twitter-dark">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
