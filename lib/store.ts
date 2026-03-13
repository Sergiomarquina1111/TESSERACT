import { create } from 'zustand'

export interface UserProfile {
  uid: string
  name: string
  email: string
  role: 'admin' | 'team_lead' | 'member'
  teamId: string | null
}

interface AppState {
  userProfile: UserProfile | null
  setUserProfile: (profile: UserProfile | null) => void
}

export const useAppStore = create<AppState>((set) => ({
  userProfile: null,
  setUserProfile: (userProfile) => set({ userProfile }),
}))
