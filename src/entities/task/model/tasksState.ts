import { SortOrder } from "../../../shared/config/constants";
import { Task } from "./task";

export interface TasksState {
  items: Task[];
  favorites: Task[];
  deleted: Task[];
  search: string;
  page: number;
  sort: SortOrder;
}
