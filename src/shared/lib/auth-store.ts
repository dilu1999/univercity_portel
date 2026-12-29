"use client";

import { create } from "zustand";
import type { PortalType, UUID, UserRole } from "@/src/shared/types";
import { ROLE_PORTAL_MAP } from "./constants";

export interface SessionUser {
  id: UUID;
  fullName: string;
  email: string;
  role: UserRole;
  universityId: UUID | null;
  companyName?: string | null;
  accessToken?: string | null;
}

interface AppState {
  user: SessionUser | null;
  activePortal: PortalType;
  sidebarCollapsed: boolean;
  mobileSidebarOpen: boolean;
  notificationDrawerOpen: boolean;
  setUser: (user: SessionUser | null) => void;
  setActivePortal: (portal: PortalType) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileSidebarOpen: (open: boolean) => void;
  setNotificationDrawerOpen: (open: boolean) => void;
  logout: () => void;
}

const DEFAULT_DEMO_USER: SessionUser = {
  id: "usr-00000001-0000-4000-8000-000000000001",
  fullName: "Claire Bennett",
  email: "claire.bennett@utc.example.edu",
  role: "PLATFORM_ADMIN",
  universityId: "uni-00000001-0000-4000-8000-000000000001",
  accessToken: null,
};

export const useAppStore = create<AppState>((set) => ({
  user: DEFAULT_DEMO_USER,
  activePortal: "admin",
  sidebarCollapsed: false,
  mobileSidebarOpen: false,
  notificationDrawerOpen: false,
  setUser: (user) =>
    set({
      user,
      activePortal: user ? ROLE_PORTAL_MAP[user.role] : "admin",
    }),
  setActivePortal: (activePortal) => set({ activePortal }),
  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  setMobileSidebarOpen: (mobileSidebarOpen) => set({ mobileSidebarOpen }),
  setNotificationDrawerOpen: (notificationDrawerOpen) =>
    set({ notificationDrawerOpen }),
  logout: () => set({ user: null }),
}));
