import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, X, Lightbulb } from "lucide-react";

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (scheduledAt: Date) => void;
}

export default function ScheduleModal({ isOpen, onClose, onSchedule }: ScheduleModalProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSchedule = () => {
    if (date && time) {
      const scheduledAt = new Date(`${date}T${time}`);
      onSchedule(scheduledAt);
      setDate("");
      setTime("");
    }
  };

  const handleClose = () => {
    onClose();
    setDate("");
    setTime("");
  };

  // Set default to tomorrow at 2:30 PM
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const defaultDate = tomorrow.toISOString().split('T')[0];
  const defaultTime = "14:30";

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold text-twitter-dark">
              Schedule Thread
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-8 w-8 p-0 text-twitter-gray hover:text-twitter-dark"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="schedule-date" className="text-sm font-medium text-twitter-gray mb-2 block">
              Select Date & Time
            </Label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                id="schedule-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="border-twitter-extra-light focus:ring-twitter-blue focus:border-twitter-blue"
              />
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="border-twitter-extra-light focus:ring-twitter-blue focus:border-twitter-blue"
              />
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Lightbulb className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-yellow-800">Best Time Suggestion</p>
                <p className="text-xs text-yellow-700 mt-1">
                  Based on your audience, 2:30 PM EST gets 40% more engagement
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setDate(defaultDate);
                    setTime(defaultTime);
                  }}
                  className="mt-2 h-7 text-xs border-yellow-300 text-yellow-700 hover:bg-yellow-100"
                >
                  Use suggestion
                </Button>
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center pt-4 border-t border-twitter-extra-light">
            <Button
              variant="ghost"
              onClick={handleClose}
              className="text-twitter-gray hover:text-twitter-dark"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSchedule}
              disabled={!date || !time}
              className="bg-twitter-blue hover:bg-blue-600 text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Schedule Thread
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
