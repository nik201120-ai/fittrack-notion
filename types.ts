
export type BodyPart = 'CHEST' | 'LEGS' | 'SHOULDER' | 'BACK';

export interface Exercise {
  id: string;
  name: string;
  defaultSets?: number;
  defaultReps?: number;
  demoUrl?: string; // URL for image, gif, or youtube video
}

export interface DayPlan {
  id: BodyPart;
  label: string;
  subLabel: string;
  color: string;
  bgLight: string;
  bgDark: string;
  exercises: Exercise[];
}

export interface ExerciseLog {
  weight: string;
  sets: string;
  settings: string; // Seat height, pin position, etc.
  photo?: File | null;
  notes?: string;
}

export interface WorkoutSession {
  date: string; // ISO date
  bodyPart: BodyPart;
  bodyPartLabel?: string; // 中文部位名稱
  logs: Record<string, ExerciseLog>; // Map exercise ID to log
  logText?: string; // 格式化後的純文字紀錄
}