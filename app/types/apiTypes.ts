export interface LoginForm {
  username: string;
  password: string;
}

export const enum UserRole {
  SURVIVOR = 'SURVIVOR', 
  NIKITA = 'NIKITA', 
  ADMIN = 'ADMIN' 
}

export interface Pagination {
  limit: number,
  nextCursor: string,
  hasMore: boolean,
}

export interface UserResponse {
  username: string,
  role: UserRole,
}

export interface LoginResponse extends UserResponse {
  token: string,
}

export interface Round {
  id: string;
  startTime: string;
  endTime: string;
  totalScore: number;
  createdAt: string
}

export interface RoundsResponse {
  data: Round[];
  pagination: Pagination
}

interface Stats {
  taps: number,
  score: number,
  user: {
    username: string
  }
}

export interface RoundResponse {
  round: Round;
  topStats: Stats[];
  myStats: {
    taps: number,
    score: number,
  };
}

export interface TapResponse {
  taps: number,
  score: number,
}
