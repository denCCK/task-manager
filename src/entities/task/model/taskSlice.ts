import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SortOrder } from "../../../shared/config/constants";
import { Task } from "./task";

interface TasksState {
  items: Task[];
  favorites: Task[];
  search: string;
  page: number;
  sort: SortOrder;
}

const initialState: TasksState = {
  items: [],
  favorites: [],
  search: "",
  page: 1,
  sort: SortOrder.DEFAULT,
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Task>) => {
      state.items.push(action.payload);
    },
    editTask: (state, action: PayloadAction<Task>) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index >= 0) {
        state.items[index] = action.payload;
        const favoritesIndex = state.favorites.findIndex(
          (item) => item.id === action.payload.id
        );
        state.favorites[favoritesIndex] = action.payload;
      }
    },
    toggleFavorite: (state, action: PayloadAction<Task>) => {
      const exists = state.favorites.find(
        (item) => item.id === action.payload.id
      );
      state.favorites = exists
        ? state.favorites.filter((item) => item.id !== action.payload.id)
        : [...state.favorites, action.payload];
    },
    setSort: (state, action: PayloadAction<SortOrder>) => {
      state.sort = action.payload;
    },
    deleteTask: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.favorites = state.favorites.filter(
        (item) => item.id !== action.payload
      );
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
  },
});

export const {
  addTask,
  editTask,
  deleteTask,
  setSearch,
  toggleFavorite,
  setSort,
} = tasksSlice.actions;
export default tasksSlice.reducer;
