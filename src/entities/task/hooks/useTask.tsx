import { useMemo, useState } from "react";
import { addTask, deleteTask, editTask, setSearch, setSort, toggleFavorite } from "../model/taskSlice";
import { Task } from "../model/task";
import { useAppDispatch, useAppSelector } from "./useAppDispatch";
import { SortOrder } from "../../../shared/config/constants";

export function useTasks() {
  const dispatch = useAppDispatch()
  const { items, search, favorites, sort } = useAppSelector(
    (state) => state.tasks
  );

  const [title, setTitle] = useState<string>("");
  const [body, setBody] = useState<string>("");
  const [date, setDate] = useState<string>(new Date().toLocaleDateString('ru-RU'));
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [showDelModal, setShowDelModal] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      if (sort === SortOrder.DATE_ASC) return new Date(a.date).getTime() - new Date(b.date).getTime();
      if (sort === SortOrder.DATE_DESC) return new Date(b.date).getTime() - new Date(a.date).getTime();
      return 0;
    });
  }, [items, sort]);

  const searchedItems = useMemo(() => {
    if (!search.trim()) return sortedItems;
    const query = search.toLowerCase();
    return sortedItems.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.body.toLowerCase().includes(query)
    );
  }, [search, sortedItems]);
  const handleAddTask = (title: string, body: string, date: string): void => {
    if (!title.trim() || !body.trim()) return;
    const newTask: Task = {
      id: Date.now(),
      date,
      title,
      body,
    };
    dispatch(addTask(newTask));
  };
  const handleEditTask = (id: number, title: string, body: string, date: string): void => {
    if (!title.trim() || !body.trim()) return;
    const editedTask: Task = {
      id,
      date,
      title,
      body,
    };
    dispatch(editTask(editedTask));
  }
  const handleDeleteTask = (task: Task) => dispatch(deleteTask(task.id));
  const changeSearch = (filter: string) => dispatch(setSearch(filter));
  const toggleFav = (task: Task) => dispatch(toggleFavorite(task));

  const changeSort = (sort: SortOrder) => dispatch(setSort(sort));
  const handleSortClear = () => changeSort(SortOrder.DEFAULT);
  const handleSortToggle = (): void => {
    sort === SortOrder.DEFAULT
      ? changeSort(SortOrder.DATE_ASC)
      : changeSort(
          sort === SortOrder.DATE_ASC
            ? SortOrder.DATE_DESC
            : SortOrder.DATE_ASC
        );
  };

  return {
    items: searchedItems,
    search,
    favorites,
    sort,
    title,
    setTitle,
    body,
    setBody,
    date,
    setDate,
    selectedTask,
    setSelectedTask,
    showModal,
    setShowModal,
    showAddModal,
    setShowAddModal,
    showDelModal,
    setShowDelModal,
    handleAddTask,
    changeSearch,
    toggleFav,
    handleEditTask,
    handleDeleteTask,
    changeSort,
    handleSortToggle,
    handleSortClear,
  };
}
