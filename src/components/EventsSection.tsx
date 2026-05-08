import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import { clubLabels, mockApi } from "@/services/mockApi";

const formatEventDate = (eventDate: string) => {
  if (!eventDate) {
    return "Date not set";
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(eventDate));
};

const EventsSection = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [joinedEventIds, setJoinedEventIds] = useState<string[]>(() => mockApi.getJoinedEventIds(user));
  const events = useMemo(() => mockApi.getVisibleEvents(user), [user]);

  useEffect(() => {
    setJoinedEventIds(mockApi.getJoinedEventIds(user));
  }, [user]);

  const handleJoinEvent = (eventId: string) => {
    if (!user) {
      return;
    }

    const response = mockApi.joinEvent(user, eventId);

    if (response.success) {
      setJoinedEventIds(mockApi.getJoinedEventIds(user));
      toast({
        title: "Event Joined",
        description: response.message,
      });
      return;
    }

    toast({
      title: "Could Not Join",
      description: response.message,
      variant: "destructive",
    });
  };

  return (
    <section id="events" className="scroll-mt-20 py-16 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Upcoming <span className="bg-gradient-hero bg-clip-text text-transparent">Events</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Approved club events appear here after faculty review.
          </p>
        </div>

        {events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Card key={event.id} className="shadow-card">
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <CardTitle className="text-xl">{event.title}</CardTitle>
                      <CardDescription>{clubLabels[event.club]}</CardDescription>
                    </div>
                    <Badge variant={(event.audience || "club_members") === "open_to_all" ? "secondary" : "outline"}>
                      {(event.audience || "club_members") === "open_to_all" ? "Open" : "Club"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">{event.description}</p>
                  <div className="grid gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-primary" />
                      <span>{formatEventDate(event.eventDate)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span>
                        {(event.audience || "club_members") === "open_to_all"
                          ? "Anyone can join"
                          : "Club members only"}
                      </span>
                    </div>
                  </div>
                  {!user ? (
                    <Button variant="hero" className="w-full" asChild>
                      <Link to="/login">Login to Join Event</Link>
                    </Button>
                  ) : user.userType === "member" ? (
                    <Button
                      variant={joinedEventIds.includes(event.id) ? "secondary" : "hero"}
                      className="w-full"
                      disabled={joinedEventIds.includes(event.id)}
                      onClick={() => handleJoinEvent(event.id)}
                    >
                      {joinedEventIds.includes(event.id) ? "Joined" : "Join Event"}
                    </Button>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border bg-background p-8 text-center">
            <p className="font-medium text-foreground">No approved events yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Events created by leaders will show here once faculty approves them.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsSection;
