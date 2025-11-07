import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Task } from "../model/task";
import { toggleFavorite } from "../model/taskSlice";
import { useAppSelector } from "./useAppDispatch";

export const useFavoritesSync = () => {
  const dispatch = useDispatch();
  const favorites = useAppSelector((state) => state.tasks.favorites);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved)
      try {
        const parsed: Task[] = JSON.parse(saved);
        if (parsed.length > 0 && favorites.length === 0)
          parsed.forEach((task) => dispatch(toggleFavorite(task)));
      } catch {
        console.warn("Ошибка при чтении favorites из localStorage");
      }
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);
};
