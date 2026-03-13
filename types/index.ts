export type Role = 'admin' | 'team_lead' | 'member'

export interface Team {
  id: string
  name: string
  lead_id: string
  hackathon_id: string
  track: 'immersive_3d' | 'ai_ml' | 'open_innovation'
  created_at: string
}

export interface Session {
  id: string
  team_id: string
  problem_statement: string
  framework_state: FrameworkState
  status: 'active' | 'completed' | 'archived'
  created_at: string
  updated_at: string
}

export interface FrameworkState {
  invisible: string
  broken_assumption: string
  revelation: string
  cost_of_inaction: string
  stage: 1 | 2 | 3 | 4 | 5
}

export interface Solution {
  id: string
  session_id: string
  team_id: string
  title: string
  revelation: string
  cost_visual_url: string | null
  is_published: boolean
  score: number | null
  created_at: string
}
