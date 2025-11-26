import { Priority } from "../../../shared/config/constants";

export interface Task {
  id: number;
  title: string;
  body: string;
  deadlineDate: string;
  priority: Priority;
  isComplete: boolean;
}
