// Mock API Service - Simulates backend using localStorage
export type UserRole = "admin" | "faculty" | "club_leader" | "member";
export type ClubKey = "mudra" | "traces-of-lenses" | "aalap" | "abhinaya";

export interface UserAccount {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  password: string;
  userType: UserRole;
  assignedClub?: ClubKey;
  branch?: string;
  year?: string;
  createdAt: string;
}

export interface SafeUser {
  id: string;
  name: string;
  rollNumber: string;
  email: string;
  userType: UserRole;
  assignedClub?: ClubKey;
  branch?: string;
  year?: string;
}

export interface CreateUserInput {
  name: string;
  rollNumber: string;
  email: string;
  password: string;
  userType: UserRole;
  assignedClub?: ClubKey;
  branch?: string;
  year?: string;
}

export type EventStatus = "sent_to_faculty" | "approved" | "rejected";
export type EventAudience = "club_members" | "open_to_all";

export interface ClubEvent {
  id: string;
  title: string;
  description: string;
  eventDate: string;
  venue: string;
  audience: EventAudience;
  club: ClubKey;
  createdById: string;
  createdByName: string;
  facultyId: string;
  facultyName: string;
  status: EventStatus;
  createdAt: string;
}

export interface CreateEventInput {
  title: string;
  description: string;
  eventDate: string;
  venue: string;
  audience: EventAudience;
}

export type JoinRequestStatus = "pending" | "approved" | "rejected";

export interface ClubJoinRequest {
  id: string;
  club: ClubKey;
  memberId: string;
  memberName: string;
  rollNumber: string;
  email: string;
  phone: string;
  experience: string;
  motivation: string;
  status: JoinRequestStatus;
  createdAt: string;
}

export interface CreateJoinRequestInput {
  club: ClubKey;
  phone: string;
  experience: string;
  motivation: string;
}

export interface EventJoin {
  id: string;
  eventId: string;
  memberId: string;
  memberName: string;
  rollNumber: string;
  joinedAt: string;
}

interface RegistrationData {
  name: string;
  rollNumber: string;
  email: string;
  phone: string;
  branch: string;
  year: string;
  interests: string;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

const STORAGE_KEY = "kmit_registrations";
const USERS_STORAGE_KEY = "kmit_users";
const EVENTS_STORAGE_KEY = "kmit_events";
const JOIN_REQUESTS_STORAGE_KEY = "kmit_join_requests";
const EVENT_JOINS_STORAGE_KEY = "kmit_event_joins";
const USERS_SEED_VERSION_KEY = "kmit_users_seed_version";
const CURRENT_USERS_SEED_VERSION = "2";

export const roleLabels: Record<UserRole, string> = {
  admin: "Admin",
  faculty: "Faculty Member",
  club_leader: "Club Leader",
  member: "Member",
};

export const clubLabels: Record<ClubKey, string> = {
  mudra: "Mudra",
  "traces-of-lenses": "Traces of Lenses",
  aalap: "Aalap",
  abhinaya: "Abhinaya",
};

const roleRank: Record<UserRole, number> = {
  admin: 4,
  faculty: 3,
  club_leader: 2,
  member: 1,
};

const defaultUsers: UserAccount[] = [
  {
    id: "admin_1",
    name: "Admin User",
    rollNumber: "ADMIN001",
    email: "admin@kmit.edu.in",
    password: "admin123",
    userType: "admin",
    createdAt: new Date().toISOString(),
  },
  {
    id: "faculty_mudra",
    name: "Dr. Meera Rao",
    rollNumber: "FAC001",
    email: "faculty.mudra@kmit.edu.in",
    password: "faculty123",
    userType: "faculty",
    assignedClub: "mudra",
    createdAt: new Date().toISOString(),
  },
  {
    id: "faculty_aalap",
    name: "Prof. Suresh Kumar",
    rollNumber: "FAC002",
    email: "faculty.aalap@kmit.edu.in",
    password: "faculty123",
    userType: "faculty",
    assignedClub: "aalap",
    createdAt: new Date().toISOString(),
  },
  {
    id: "faculty_lenses",
    name: "Prof. Kavitha Iyer",
    rollNumber: "FAC003",
    email: "faculty.lenses@kmit.edu.in",
    password: "faculty123",
    userType: "faculty",
    assignedClub: "traces-of-lenses",
    createdAt: new Date().toISOString(),
  },
  {
    id: "faculty_abhinaya",
    name: "Dr. Nikhil Varma",
    rollNumber: "FAC004",
    email: "faculty.abhinaya@kmit.edu.in",
    password: "faculty123",
    userType: "faculty",
    assignedClub: "abhinaya",
    createdAt: new Date().toISOString(),
  },
  {
    id: "leader_mudra",
    name: "Priya Sharma",
    rollNumber: "CLUB001",
    email: "leader.mudra@kmit.edu.in",
    password: "leader123",
    userType: "club_leader",
    assignedClub: "mudra",
    createdAt: new Date().toISOString(),
  },
  {
    id: "leader_aalap",
    name: "Raghav Kumar",
    rollNumber: "CLUB002",
    email: "leader.aalap@kmit.edu.in",
    password: "leader123",
    userType: "club_leader",
    assignedClub: "aalap",
    createdAt: new Date().toISOString(),
  },
  {
    id: "leader_lenses",
    name: "Arjun Patel",
    rollNumber: "CLUB003",
    email: "leader.lenses@kmit.edu.in",
    password: "leader123",
    userType: "club_leader",
    assignedClub: "traces-of-lenses",
    createdAt: new Date().toISOString(),
  },
  {
    id: "leader_abhinaya",
    name: "Sneha Reddy",
    rollNumber: "CLUB004",
    email: "leader.abhinaya@kmit.edu.in",
    password: "leader123",
    userType: "club_leader",
    assignedClub: "abhinaya",
    createdAt: new Date().toISOString(),
  },
  {
    id: "member_1",
    name: "Vikas Singh",
    rollNumber: "21K61A0501",
    email: "21K61A0501@kmit.edu.in",
    password: "password123",
    userType: "member",
    assignedClub: "mudra",
    branch: "cse",
    year: "3",
    createdAt: new Date().toISOString(),
  },
  {
    id: "member_2",
    name: "Ananya Reddy",
    rollNumber: "21K61A0502",
    email: "21K61A0502@kmit.edu.in",
    password: "password123",
    userType: "member",
    assignedClub: "aalap",
    branch: "cse",
    year: "3",
    createdAt: new Date().toISOString(),
  },
];

const toSafeUser = (user: UserAccount): SafeUser => ({
  id: user.id,
  name: user.name,
  rollNumber: user.rollNumber,
  email: user.email,
  userType: user.userType,
  assignedClub: user.assignedClub,
  branch: user.branch,
  year: user.year,
});

const normalizeUser = (user: UserAccount): UserAccount => ({
  ...user,
  userType: user.userType === "student" ? "member" : user.userType,
});

const canManage = (manager: SafeUser, target: SafeUser): boolean => {
  if (manager.id === target.id) {
    return false;
  }

  if (roleRank[manager.userType] <= roleRank[target.userType]) {
    return false;
  }

  if (manager.userType === "admin") {
    return true;
  }

  return !!manager.assignedClub && manager.assignedClub === target.assignedClub;
};

const canCreate = (manager: SafeUser, newUser: CreateUserInput): boolean => {
  if (roleRank[manager.userType] <= roleRank[newUser.userType]) {
    return false;
  }

  if (manager.userType === "admin") {
    return true;
  }

  return !!manager.assignedClub && manager.assignedClub === newUser.assignedClub;
};

// Initialize and migrate mock users
const initializeMockUsers = () => {
  const existing = localStorage.getItem(USERS_STORAGE_KEY);

  if (!existing) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
    localStorage.setItem(USERS_SEED_VERSION_KEY, CURRENT_USERS_SEED_VERSION);
    return;
  }

  try {
    const parsedUsers = JSON.parse(existing).map(normalizeUser);
    const seedVersion = localStorage.getItem(USERS_SEED_VERSION_KEY);

    if (seedVersion === CURRENT_USERS_SEED_VERSION) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(parsedUsers));
      return;
    }

    const mergedUsers = [...parsedUsers];

    defaultUsers.forEach((defaultUser) => {
      const existingIndex = mergedUsers.findIndex((user) => user.id === defaultUser.id);
      if (existingIndex === -1) {
        mergedUsers.push(defaultUser);
        return;
      }

      mergedUsers[existingIndex] = {
        ...defaultUser,
        ...mergedUsers[existingIndex],
        assignedClub: mergedUsers[existingIndex].assignedClub || defaultUser.assignedClub,
      };
    });

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(mergedUsers));
    localStorage.setItem(USERS_SEED_VERSION_KEY, CURRENT_USERS_SEED_VERSION);
  } catch {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(defaultUsers));
    localStorage.setItem(USERS_SEED_VERSION_KEY, CURRENT_USERS_SEED_VERSION);
  }
};

// Initialize on import
initializeMockUsers();

export const mockApi = {
  register: async (formData: RegistrationData): Promise<ApiResponse<{ id: string }>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          const registrations = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
          if (registrations.some((reg: RegistrationData) => reg.email === formData.email)) {
            resolve({
              success: false,
              message: "Email already registered",
            });
            return;
          }

          const newRegistration = {
            ...formData,
            id: `reg_${Date.now()}`,
            createdAt: new Date().toISOString(),
            status: "pending_verification",
          };

          registrations.push(newRegistration);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(registrations));

          resolve({
            success: true,
            message: "Registration successful! Please verify your email.",
            data: { id: newRegistration.id },
          });
        } catch (error) {
          resolve({
            success: false,
            message: "Registration failed. Please try again.",
          });
        }
      }, 800);
    });
  },

  login: async (
    loginId: string,
    password: string,
    userType: UserRole,
  ): Promise<ApiResponse<{ token: string; user: SafeUser }>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]").map(normalizeUser);
          const user = users.find(
            (u) =>
              (u.rollNumber.toLowerCase() === loginId.toLowerCase() ||
                u.email.toLowerCase() === loginId.toLowerCase()) &&
              u.password === password &&
              u.userType === userType,
          );

          if (user) {
            const token = `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
            const userData = toSafeUser(user);

            localStorage.setItem("auth_token", token);
            localStorage.setItem("current_user", JSON.stringify(userData));
            localStorage.setItem("user", JSON.stringify(userData));

            resolve({
              success: true,
              message: `Welcome back, ${user.name}!`,
              data: { token, user: userData },
            });
          } else {
            resolve({
              success: false,
              message: `Invalid ${roleLabels[userType]} ID or password`,
            });
          }
        } catch (error) {
          resolve({
            success: false,
            message: "Login failed. Please try again.",
          });
        }
      }, 600);
    });
  },

  logout: (): void => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("current_user");
    localStorage.removeItem("user");
  },

  getRegistrations: (): RegistrationData[] => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  },

  getMockUsers: (): SafeUser[] => {
    try {
      const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]").map(normalizeUser);
      return users.map(toSafeUser);
    } catch {
      return [];
    }
  },

  getManageableUsers: (manager: SafeUser): SafeUser[] => {
    try {
      const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]").map(normalizeUser);
      return users.map(toSafeUser).filter((target) => canManage(manager, target));
    } catch {
      return [];
    }
  },

  getCreatableRoles: (manager: SafeUser): UserRole[] => {
    const roles: UserRole[] = ["faculty", "club_leader", "member"];
    return roles.filter((role) => roleRank[manager.userType] > roleRank[role]);
  },

  addUser: (manager: SafeUser, newUser: CreateUserInput): ApiResponse<{ user: SafeUser }> => {
    try {
      const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]").map(normalizeUser);
      const trimmedUser: CreateUserInput = {
        ...newUser,
        name: newUser.name.trim(),
        rollNumber: newUser.rollNumber.trim().toUpperCase(),
        email: newUser.email.trim().toLowerCase(),
        password: newUser.password.trim(),
      };

      if (!trimmedUser.name || !trimmedUser.rollNumber || !trimmedUser.email || !trimmedUser.password) {
        return {
          success: false,
          message: "Name, ID, email, and password are required",
        };
      }

      if (trimmedUser.userType !== "admin" && !trimmedUser.assignedClub) {
        return {
          success: false,
          message: "Please assign a club for this account",
        };
      }

      if (!canCreate(manager, trimmedUser)) {
        return {
          success: false,
          message: "You do not have permission to add this role",
        };
      }

      const duplicate = users.some(
        (user) =>
          user.rollNumber.toLowerCase() === trimmedUser.rollNumber.toLowerCase() ||
          user.email.toLowerCase() === trimmedUser.email.toLowerCase(),
      );

      if (duplicate) {
        return {
          success: false,
          message: "An account with this ID or email already exists",
        };
      }

      const createdUser: UserAccount = {
        ...trimmedUser,
        id: `${trimmedUser.userType}_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };

      users.push(createdUser);
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

      return {
        success: true,
        message: `${createdUser.name} added as ${roleLabels[createdUser.userType]}`,
        data: { user: toSafeUser(createdUser) },
      };
    } catch {
      return {
        success: false,
        message: "Could not add user. Please try again.",
      };
    }
  },

  createEvent: (leader: SafeUser, eventInput: CreateEventInput): ApiResponse<{ event: ClubEvent }> => {
    try {
      if (leader.userType !== "club_leader" || !leader.assignedClub) {
        return {
          success: false,
          message: "Only assigned club leaders can create events",
        };
      }

      const trimmedEvent = {
        title: eventInput.title.trim(),
        description: eventInput.description.trim(),
        eventDate: eventInput.eventDate,
        venue: eventInput.venue.trim(),
        audience: eventInput.audience || "club_members",
      };

      if (!trimmedEvent.title || !trimmedEvent.description || !trimmedEvent.eventDate || !trimmedEvent.venue) {
        return {
          success: false,
          message: "Title, description, date, and venue are required",
        };
      }

      const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]").map(normalizeUser);
      const faculty = users.find(
        (user) => user.userType === "faculty" && user.assignedClub === leader.assignedClub,
      );

      if (!faculty) {
        return {
          success: false,
          message: `No faculty member is assigned to ${clubLabels[leader.assignedClub]}`,
        };
      }

      const events: ClubEvent[] = JSON.parse(localStorage.getItem(EVENTS_STORAGE_KEY) || "[]");
      const createdEvent: ClubEvent = {
        ...trimmedEvent,
        id: `event_${Date.now()}`,
        club: leader.assignedClub,
        createdById: leader.id,
        createdByName: leader.name,
        facultyId: faculty.id,
        facultyName: faculty.name,
        status: "sent_to_faculty",
        createdAt: new Date().toISOString(),
      };

      events.push(createdEvent);
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));

      return {
        success: true,
        message: `Event sent to ${faculty.name} for ${clubLabels[leader.assignedClub]}`,
        data: { event: createdEvent },
      };
    } catch {
      return {
        success: false,
        message: "Could not create event. Please try again.",
      };
    }
  },

  getEventsForUser: (user: SafeUser): ClubEvent[] => {
    try {
      const events: ClubEvent[] = JSON.parse(localStorage.getItem(EVENTS_STORAGE_KEY) || "[]");

      if (user.userType === "admin") {
        return events;
      }

      if (user.userType === "faculty") {
        return events.filter((event) => event.facultyId === user.id);
      }

      if (user.userType === "club_leader") {
        return events.filter((event) => event.createdById === user.id);
      }

      return events.filter((event) => event.club === user.assignedClub);
    } catch {
      return [];
    }
  },

  getVisibleEvents: (user?: SafeUser | null): ClubEvent[] => {
    try {
      const events: ClubEvent[] = JSON.parse(localStorage.getItem(EVENTS_STORAGE_KEY) || "[]");
      const approvedEvents = events.filter((event) => event.status === "approved");

      if (!user) {
        return approvedEvents.filter((event) => (event.audience || "club_members") === "open_to_all");
      }

      if (user.userType === "admin") {
        return approvedEvents;
      }

      return approvedEvents.filter((event) => {
        const audience = event.audience || "club_members";
        return audience === "open_to_all" || event.club === user.assignedClub;
      });
    } catch {
      return [];
    }
  },

  updateEventStatus: (
    faculty: SafeUser,
    eventId: string,
    status: "approved" | "rejected",
  ): ApiResponse<{ event: ClubEvent }> => {
    try {
      if (faculty.userType !== "faculty") {
        return {
          success: false,
          message: "Only faculty members can approve or reject events",
        };
      }

      const events: ClubEvent[] = JSON.parse(localStorage.getItem(EVENTS_STORAGE_KEY) || "[]");
      const eventIndex = events.findIndex((event) => event.id === eventId);

      if (eventIndex === -1) {
        return {
          success: false,
          message: "Event not found",
        };
      }

      const targetEvent = events[eventIndex];
      if (targetEvent.facultyId !== faculty.id || targetEvent.club !== faculty.assignedClub) {
        return {
          success: false,
          message: "This event is not assigned to your faculty account",
        };
      }

      const updatedEvent: ClubEvent = {
        ...targetEvent,
        status,
      };

      events[eventIndex] = updatedEvent;
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events));

      return {
        success: true,
        message: `${targetEvent.title} ${status}`,
        data: { event: updatedEvent },
      };
    } catch {
      return {
        success: false,
        message: "Could not update event status. Please try again.",
      };
    }
  },

  requestToJoinClub: (
    member: SafeUser,
    requestInput: CreateJoinRequestInput,
  ): ApiResponse<{ request: ClubJoinRequest }> => {
    try {
      if (member.userType !== "member") {
        return {
          success: false,
          message: "Only members can request to join a club",
        };
      }

      const trimmedRequest = {
        ...requestInput,
        phone: requestInput.phone.trim(),
        experience: requestInput.experience.trim(),
        motivation: requestInput.motivation.trim(),
      };

      if (!trimmedRequest.phone || !trimmedRequest.motivation) {
        return {
          success: false,
          message: "Phone number and motivation are required",
        };
      }

      const requests: ClubJoinRequest[] = JSON.parse(localStorage.getItem(JOIN_REQUESTS_STORAGE_KEY) || "[]");
      const existingRequest = requests.find(
        (request) =>
          request.club === trimmedRequest.club &&
          request.memberId === member.id &&
          request.status === "pending",
      );

      if (existingRequest) {
        return {
          success: false,
          message: `You already have a pending request for ${clubLabels[trimmedRequest.club]}`,
        };
      }

      const createdRequest: ClubJoinRequest = {
        id: `join_req_${Date.now()}`,
        club: trimmedRequest.club,
        memberId: member.id,
        memberName: member.name,
        rollNumber: member.rollNumber,
        email: member.email,
        phone: trimmedRequest.phone,
        experience: trimmedRequest.experience,
        motivation: trimmedRequest.motivation,
        status: "pending",
        createdAt: new Date().toISOString(),
      };

      requests.push(createdRequest);
      localStorage.setItem(JOIN_REQUESTS_STORAGE_KEY, JSON.stringify(requests));

      return {
        success: true,
        message: `Request sent to ${clubLabels[trimmedRequest.club]} leader`,
        data: { request: createdRequest },
      };
    } catch {
      return {
        success: false,
        message: "Could not send join request. Please try again.",
      };
    }
  },

  getJoinRequestsForUser: (user: SafeUser): ClubJoinRequest[] => {
    try {
      const requests: ClubJoinRequest[] = JSON.parse(localStorage.getItem(JOIN_REQUESTS_STORAGE_KEY) || "[]");

      if (user.userType === "admin") {
        return requests;
      }

      if (user.userType === "club_leader" && user.assignedClub) {
        return requests.filter((request) => request.club === user.assignedClub);
      }

      if (user.userType === "member") {
        return requests.filter((request) => request.memberId === user.id);
      }

      return [];
    } catch {
      return [];
    }
  },

  updateJoinRequestStatus: (
    leader: SafeUser,
    requestId: string,
    status: "approved" | "rejected",
  ): ApiResponse<{ request: ClubJoinRequest }> => {
    try {
      if (leader.userType !== "club_leader" || !leader.assignedClub) {
        return {
          success: false,
          message: "Only assigned club leaders can approve or reject member requests",
        };
      }

      const requests: ClubJoinRequest[] = JSON.parse(localStorage.getItem(JOIN_REQUESTS_STORAGE_KEY) || "[]");
      const requestIndex = requests.findIndex((request) => request.id === requestId);

      if (requestIndex === -1) {
        return {
          success: false,
          message: "Join request not found",
        };
      }

      const targetRequest = requests[requestIndex];
      if (targetRequest.club !== leader.assignedClub) {
        return {
          success: false,
          message: "This request is not assigned to your club",
        };
      }

      const updatedRequest: ClubJoinRequest = {
        ...targetRequest,
        status,
      };

      requests[requestIndex] = updatedRequest;
      localStorage.setItem(JOIN_REQUESTS_STORAGE_KEY, JSON.stringify(requests));

      if (status === "approved") {
        const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]").map(normalizeUser);
        const memberIndex = users.findIndex((storedUser) => storedUser.id === targetRequest.memberId);

        if (memberIndex !== -1) {
          users[memberIndex] = {
            ...users[memberIndex],
            assignedClub: targetRequest.club,
          };
          localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
        }
      }

      return {
        success: true,
        message: `${targetRequest.memberName} ${status} for ${clubLabels[targetRequest.club]}`,
        data: { request: updatedRequest },
      };
    } catch {
      return {
        success: false,
        message: "Could not update join request. Please try again.",
      };
    }
  },

  joinEvent: (member: SafeUser, eventId: string): ApiResponse<{ join: EventJoin }> => {
    try {
      if (member.userType !== "member") {
        return {
          success: false,
          message: "Only members can join events",
        };
      }

      const events: ClubEvent[] = JSON.parse(localStorage.getItem(EVENTS_STORAGE_KEY) || "[]");
      const event = events.find((storedEvent) => storedEvent.id === eventId);

      if (!event || event.status !== "approved") {
        return {
          success: false,
          message: "This event is not available to join",
        };
      }

      const audience = event.audience || "club_members";
      if (audience === "club_members" && member.assignedClub !== event.club) {
        return {
          success: false,
          message: `Only ${clubLabels[event.club]} members can join this event`,
        };
      }

      const joins: EventJoin[] = JSON.parse(localStorage.getItem(EVENT_JOINS_STORAGE_KEY) || "[]");
      const alreadyJoined = joins.some((join) => join.eventId === eventId && join.memberId === member.id);

      if (alreadyJoined) {
        return {
          success: false,
          message: "You have already joined this event",
        };
      }

      const createdJoin: EventJoin = {
        id: `event_join_${Date.now()}`,
        eventId,
        memberId: member.id,
        memberName: member.name,
        rollNumber: member.rollNumber,
        joinedAt: new Date().toISOString(),
      };

      joins.push(createdJoin);
      localStorage.setItem(EVENT_JOINS_STORAGE_KEY, JSON.stringify(joins));

      return {
        success: true,
        message: `You joined ${event.title}`,
        data: { join: createdJoin },
      };
    } catch {
      return {
        success: false,
        message: "Could not join event. Please try again.",
      };
    }
  },

  getJoinedEventIds: (member?: SafeUser | null): string[] => {
    try {
      if (!member || member.userType !== "member") {
        return [];
      }

      const joins: EventJoin[] = JSON.parse(localStorage.getItem(EVENT_JOINS_STORAGE_KEY) || "[]");
      return joins.filter((join) => join.memberId === member.id).map((join) => join.eventId);
    } catch {
      return [];
    }
  },

  removeUser: (manager: SafeUser, targetId: string): ApiResponse<{ removedId: string }> => {
    try {
      const users: UserAccount[] = JSON.parse(localStorage.getItem(USERS_STORAGE_KEY) || "[]").map(normalizeUser);
      const target = users.find((user) => user.id === targetId);

      if (!target) {
        return {
          success: false,
          message: "User not found",
        };
      }

      if (!canManage(manager, toSafeUser(target))) {
        return {
          success: false,
          message: "You do not have permission to remove this user",
        };
      }

      localStorage.setItem(
        USERS_STORAGE_KEY,
        JSON.stringify(users.filter((user) => user.id !== targetId)),
      );

      return {
        success: true,
        message: `${target.name} removed from ${target.assignedClub ? clubLabels[target.assignedClub] : "the system"}`,
        data: { removedId: targetId },
      };
    } catch {
      return {
        success: false,
        message: "Could not remove user. Please try again.",
      };
    }
  },

  clearData: (): void => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(USERS_STORAGE_KEY);
    localStorage.removeItem(EVENTS_STORAGE_KEY);
    localStorage.removeItem(JOIN_REQUESTS_STORAGE_KEY);
    localStorage.removeItem(EVENT_JOINS_STORAGE_KEY);
    localStorage.removeItem(USERS_SEED_VERSION_KEY);
    localStorage.removeItem("auth_token");
    localStorage.removeItem("current_user");
    localStorage.removeItem("user");
    initializeMockUsers();
  },
};
