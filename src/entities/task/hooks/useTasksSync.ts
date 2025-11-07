import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Task } from "../model/task";
import { addTask } from "../model/taskSlice";
import { useAppSelector } from "./useAppDispatch";

export const useTasksSync = () => {
  const dispatch = useDispatch();
  const tasks = useAppSelector((state) => state.tasks.items);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved)
      try {
        const parsed: Task[] = JSON.parse(saved);
        if (parsed.length > 0 && tasks.length === 0)
          parsed.forEach((task) => dispatch(addTask(task)));
      } catch {
        console.warn("Ошибка при чтении tasks из localStorage");
      }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
};
