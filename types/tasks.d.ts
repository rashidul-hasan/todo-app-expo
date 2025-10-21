export interface Task {
  id: string;
  text: string;
  isFavorite: boolean;
  createdAt: number;
}

export type TaskAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'TOGGLE_FAVORITE'; payload: string };