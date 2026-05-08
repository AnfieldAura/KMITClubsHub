import { type FormEvent, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarPlus, Check, Inbox, LogOut, PlusCircle, ShieldCheck, Trash2, Users, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import {
  ClubJoinRequest,
  ClubEvent,
  clubLabels,
  ClubKey,
  CreateEventInput,
  CreateUserInput,
  mockApi,
  roleLabels,
  SafeUser,
  UserRole,
} from "@/services/mockApi";

const allClubs = Object.entries(clubLabels) as [ClubKey, string][];

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [manageableUsers, setManageableUsers] = useState<SafeUser[]>([]);
  const [events, setEvents] = useState<ClubEvent[]>([]);
  const [joinRequests, setJoinRequests] = useState<ClubJoinRequest[]>([]);
  const [newUser, setNewUser] = useState<CreateUserInput>({
    name: "",
    rollNumber: "",
    email: "",
    password: "",
    userType: "member",
    assignedClub: "mudra",
    branch: "",
    year: "",
  });
  const [newEvent, setNewEvent] = useState<CreateEventInput>({
    title: "",
    description: "",
    eventDate: "",
    venue: "",
    audience: "club_members",
  });

  const refreshDashboardData = () => {
    if (user) {
      setManageableUsers(mockApi.getManageableUsers(user));
      setEvents(mockApi.getEventsForUser(user));
      setJoinRequests(mockApi.getJoinRequestsForUser(user));
    }
  };

  useEffect(() => {
    if (!isAuthenticated || !user) {
      navigate("/login");
      return;
    }

    setManageableUsers(mockApi.getManageableUsers(user));
    setEvents(mockApi.getEventsForUser(user));
    setJoinRequests(mockApi.getJoinRequestsForUser(user));
    if (user.userType !== "admin" && user.assignedClub) {
      setNewUser((prev) => ({ ...prev, assignedClub: user.assignedClub }));
    }
  }, [isAuthenticated, navigate, user]);

  const scopeLabel = useMemo(() => {
    if (!user) {
      return "";
    }

    if (user.userType === "admin") {
      return "All clubs and accounts";
    }

    if (user.assignedClub) {
      return `${clubLabels[user.assignedClub]} club`;
    }

    return "No club assigned";
  }, [user]);

  if (!user) {
    return null;
  }

  const creatableRoles = mockApi.getCreatableRoles(user);
  const availableClubs = user.userType === "admin"
    ? allClubs
    : allClubs.filter(([clubKey]) => clubKey === user.assignedClub);

  const handleNewUserChange = (field: keyof CreateUserInput, value: string) => {
    setNewUser((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleNewEventChange = (field: keyof CreateEventInput, value: string) => {
    setNewEvent((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAddUser = (e: FormEvent) => {
    e.preventDefault();

    const response = mockApi.addUser(user, {
      ...newUser,
      userType: newUser.userType as UserRole,
      assignedClub: newUser.assignedClub as ClubKey,
    });

    if (response.success) {
      refreshDashboardData();
      setNewUser((prev) => ({
        ...prev,
        name: "",
        rollNumber: "",
        email: "",
        password: "",
        branch: "",
        year: "",
      }));
      toast({
        title: "User Added",
        description: response.message,
      });
      return;
    }

    toast({
      title: "Could Not Add User",
      description: response.message,
      variant: "destructive",
    });
  };

  const handleCreateEvent = (e: FormEvent) => {
    e.preventDefault();

    const response = mockApi.createEvent(user, newEvent);

    if (response.success) {
      refreshDashboardData();
      setNewEvent({
        title: "",
        description: "",
        eventDate: "",
        venue: "",
        audience: "club_members",
      });
      toast({
        title: "Event Sent",
        description: response.message,
      });
      return;
    }

    toast({
      title: "Could Not Send Event",
      description: response.message,
      variant: "destructive",
    });
  };

  const handleEventDecision = (eventId: string, status: "approved" | "rejected") => {
    const response = mockApi.updateEventStatus(user, eventId, status);

    if (response.success) {
      refreshDashboardData();
      toast({
        title: status === "approved" ? "Event Approved" : "Event Rejected",
        description: response.message,
      });
      return;
    }

    toast({
      title: "Action Blocked",
      description: response.message,
      variant: "destructive",
    });
  };

  const handleJoinRequestDecision = (requestId: string, status: "approved" | "rejected") => {
    const response = mockApi.updateJoinRequestStatus(user, requestId, status);

    if (response.success) {
      refreshDashboardData();
      toast({
        title: status === "approved" ? "Member Accepted" : "Request Rejected",
        description: response.message,
      });
      return;
    }

    toast({
      title: "Action Blocked",
      description: response.message,
      variant: "destructive",
    });
  };

  const handleRemove = (target: SafeUser) => {
    const response = mockApi.removeUser(user, target.id);

    if (response.success) {
      refreshDashboardData();
      toast({
        title: "User Removed",
        description: response.message,
      });
      return;
    }

    toast({
      title: "Action Blocked",
      description: response.message,
      variant: "destructive",
    });
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background pt-10 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-smooth"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <Button variant="secondary" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
          <Card className="shadow-card">
            <CardHeader>
              <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <CardTitle className="text-2xl">{user.name}</CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Signed in as</p>
                <Badge className="mt-1">{roleLabels[user.userType]}</Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Management scope</p>
                <p className="font-medium text-foreground">{scopeLabel}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Hierarchy</p>
                <p className="text-sm text-foreground">Admin to faculty member to club leader to member</p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
          {user.userType === "club_leader" && (
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">Member Join Requests</CardTitle>
                    <CardDescription>
                      Accept or reject requests sent to {user.assignedClub ? clubLabels[user.assignedClub] : "your club"}.
                    </CardDescription>
                  </div>
                  <div className="hidden h-11 w-11 items-center justify-center rounded-lg bg-muted sm:flex">
                    <Users className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {joinRequests.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Member</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Motivation</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-32 text-right">Decision</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {joinRequests.map((request) => (
                        <TableRow key={request.id}>
                          <TableCell>
                            <p className="font-medium">{request.memberName}</p>
                            <p className="text-sm text-muted-foreground">{request.rollNumber}</p>
                          </TableCell>
                          <TableCell>
                            <p>{request.email}</p>
                            <p className="text-sm text-muted-foreground">{request.phone}</p>
                          </TableCell>
                          <TableCell className="max-w-xs">
                            <p className="line-clamp-2 text-sm">{request.motivation}</p>
                          </TableCell>
                          <TableCell>
                            <Badge variant={request.status === "rejected" ? "destructive" : "secondary"}>
                              {request.status === "approved"
                                ? "Approved"
                                : request.status === "rejected"
                                  ? "Rejected"
                                  : "Pending"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            {request.status === "pending" ? (
                              <div className="flex justify-end gap-2">
                                <Button
                                  variant="success"
                                  size="icon"
                                  aria-label="Accept member request"
                                  onClick={() => handleJoinRequestDecision(request.id, "approved")}
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="destructive"
                                  size="icon"
                                  aria-label="Reject member request"
                                  onClick={() => handleJoinRequestDecision(request.id, "rejected")}
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              </div>
                            ) : (
                              <span className="text-sm text-muted-foreground">Done</span>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="rounded-lg border border-dashed border-border p-8 text-center">
                    <p className="font-medium text-foreground">No join requests yet</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Member requests for your club will appear here.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {user.userType === "club_leader" && (
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">Create Event</CardTitle>
                    <CardDescription>
                      Send a new {user.assignedClub ? clubLabels[user.assignedClub] : "club"} event to the assigned faculty member.
                    </CardDescription>
                  </div>
                  <div className="hidden h-11 w-11 items-center justify-center rounded-lg bg-muted sm:flex">
                    <CalendarPlus className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateEvent} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="eventTitle">Event Title</Label>
                    <Input
                      id="eventTitle"
                      value={newEvent.title}
                      onChange={(e) => handleNewEventChange("title", e.target.value)}
                      placeholder="Freshers dance workshop"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="eventDate">Event Date</Label>
                    <Input
                      id="eventDate"
                      type="date"
                      value={newEvent.eventDate}
                      onChange={(e) => handleNewEventChange("eventDate", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="venue">Venue</Label>
                    <Input
                      id="venue"
                      value={newEvent.venue}
                      onChange={(e) => handleNewEventChange("venue", e.target.value)}
                      placeholder="Auditorium"
                      required
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <Label>Who can join?</Label>
                    <ToggleGroup
                      type="single"
                      value={newEvent.audience}
                      onValueChange={(value) => value && handleNewEventChange("audience", value)}
                      className="grid grid-cols-1 gap-2 sm:grid-cols-2"
                    >
                      <ToggleGroupItem
                        value="club_members"
                        aria-label="Club members only"
                        className="h-12 border border-border data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                      >
                        Club Members Only
                      </ToggleGroupItem>
                      <ToggleGroupItem
                        value="open_to_all"
                        aria-label="Anyone can join"
                        className="h-12 border border-border data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
                      >
                        Anyone Can Join
                      </ToggleGroupItem>
                    </ToggleGroup>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="eventDescription">Description</Label>
                    <Textarea
                      id="eventDescription"
                      value={newEvent.description}
                      onChange={(e) => handleNewEventChange("description", e.target.value)}
                      placeholder="Add event purpose, expected participants, and resources needed"
                      className="min-h-[100px]"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Button type="submit" variant="hero" className="w-full md:w-auto">
                      <CalendarPlus className="h-4 w-4 mr-2" />
                      Send to Faculty
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {(user.userType === "faculty" || user.userType === "club_leader" || user.userType === "admin") && (
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">
                      {user.userType === "faculty" ? "Faculty Event Inbox" : "Club Events"}
                    </CardTitle>
                    <CardDescription>
                      {user.userType === "faculty"
                        ? "Events sent by club leaders assigned to you."
                        : "Track events created from your club workflow."}
                    </CardDescription>
                  </div>
                  <div className="hidden h-11 w-11 items-center justify-center rounded-lg bg-muted sm:flex">
                    <Inbox className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {events.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Event</TableHead>
                        <TableHead>Club</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Audience</TableHead>
                        <TableHead>Leader</TableHead>
                        <TableHead>Faculty</TableHead>
                        <TableHead>Status</TableHead>
                        {user.userType === "faculty" && (
                          <TableHead className="w-32 text-right">Decision</TableHead>
                        )}
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {events.map((event) => (
                        <TableRow key={event.id}>
                          <TableCell>
                            <p className="font-medium">{event.title}</p>
                            <p className="text-sm text-muted-foreground">{event.venue}</p>
                          </TableCell>
                          <TableCell>{clubLabels[event.club]}</TableCell>
                          <TableCell>{event.eventDate}</TableCell>
                          <TableCell>
                            {(event.audience || "club_members") === "open_to_all"
                              ? "Anyone can join"
                              : "Club members only"}
                          </TableCell>
                          <TableCell>{event.createdByName}</TableCell>
                          <TableCell>{event.facultyName}</TableCell>
                          <TableCell>
                            <Badge variant={event.status === "rejected" ? "destructive" : "secondary"}>
                              {event.status === "approved"
                                ? "Approved"
                                : event.status === "rejected"
                                  ? "Rejected"
                                  : "Sent to Faculty"}
                            </Badge>
                          </TableCell>
                          {user.userType === "faculty" && (
                            <TableCell className="text-right">
                              {event.status === "sent_to_faculty" ? (
                                <div className="flex justify-end gap-2">
                                  <Button
                                    variant="success"
                                    size="icon"
                                    aria-label="Approve event"
                                    onClick={() => handleEventDecision(event.id, "approved")}
                                  >
                                    <Check className="h-4 w-4" />
                                  </Button>
                                  <Button
                                    variant="destructive"
                                    size="icon"
                                    aria-label="Reject event"
                                    onClick={() => handleEventDecision(event.id, "rejected")}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              ) : (
                                <span className="text-sm text-muted-foreground">Done</span>
                              )}
                            </TableCell>
                          )}
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="rounded-lg border border-dashed border-border p-8 text-center">
                    <p className="font-medium text-foreground">No events yet</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Leader-created events will appear here after they are sent to faculty.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {creatableRoles.length > 0 && (
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">Add Account</CardTitle>
                    <CardDescription>
                      Create users below your role in the hierarchy.
                    </CardDescription>
                  </div>
                  <div className="hidden h-11 w-11 items-center justify-center rounded-lg bg-muted sm:flex">
                    <PlusCircle className="h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddUser} className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={newUser.name}
                      onChange={(e) => handleNewUserChange("name", e.target.value)}
                      placeholder="Full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="rollNumber">ID</Label>
                    <Input
                      id="rollNumber"
                      value={newUser.rollNumber}
                      onChange={(e) => handleNewUserChange("rollNumber", e.target.value)}
                      placeholder="FAC005, CLUB005, 21K61A0503"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newUser.email}
                      onChange={(e) => handleNewUserChange("email", e.target.value)}
                      placeholder="user@kmit.edu.in"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={newUser.password}
                      onChange={(e) => handleNewUserChange("password", e.target.value)}
                      placeholder="Set password"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="userType">Role</Label>
                    <select
                      id="userType"
                      value={newUser.userType}
                      onChange={(e) => handleNewUserChange("userType", e.target.value)}
                      className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {creatableRoles.map((role) => (
                        <option key={role} value={role}>
                          {roleLabels[role]}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="assignedClub">Club</Label>
                    <select
                      id="assignedClub"
                      value={newUser.assignedClub}
                      onChange={(e) => handleNewUserChange("assignedClub", e.target.value)}
                      className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      {availableClubs.map(([clubKey, clubName]) => (
                        <option key={clubKey} value={clubKey}>
                          {clubName}
                        </option>
                      ))}
                    </select>
                  </div>
                  {newUser.userType === "member" && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="branch">Branch</Label>
                        <Input
                          id="branch"
                          value={newUser.branch}
                          onChange={(e) => handleNewUserChange("branch", e.target.value)}
                          placeholder="cse"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="year">Year</Label>
                        <Input
                          id="year"
                          value={newUser.year}
                          onChange={(e) => handleNewUserChange("year", e.target.value)}
                          placeholder="3"
                        />
                      </div>
                    </>
                  )}
                  <div className="md:col-span-2">
                    <Button type="submit" variant="hero" className="w-full md:w-auto">
                      <PlusCircle className="h-4 w-4 mr-2" />
                      Add {roleLabels[newUser.userType]}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-2xl">People You Can Manage</CardTitle>
                  <CardDescription>
                    Remove accounts below your role and within your assigned club scope.
                  </CardDescription>
                </div>
                <div className="hidden h-11 w-11 items-center justify-center rounded-lg bg-muted sm:flex">
                  <Users className="h-5 w-5 text-muted-foreground" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {manageableUsers.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Club</TableHead>
                      <TableHead>ID</TableHead>
                      <TableHead className="w-28 text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {manageableUsers.map((target) => (
                      <TableRow key={target.id}>
                        <TableCell className="font-medium">{target.name}</TableCell>
                        <TableCell>{roleLabels[target.userType]}</TableCell>
                        <TableCell>
                          {target.assignedClub ? clubLabels[target.assignedClub] : "All clubs"}
                        </TableCell>
                        <TableCell>{target.rollNumber}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleRemove(target)}
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Remove
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="rounded-lg border border-dashed border-border p-8 text-center">
                  <p className="font-medium text-foreground">No removable users in your scope</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Members have view-only access, and higher roles appear only when your role can manage them.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
