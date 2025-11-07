import { Container } from "react-bootstrap";
import AddTaskModal from "../features/task/AddTaskModal";
import DelTaskModal from "../features/task/DelTaskModal";
import ScrollToTopButton from "../features/task//ScrollToTopButton";
import TaskList from "../features/task/TaskList";
import TaskModal from "../features/task/TaskModal";
import Toolbar from "../features/task/Toolbar";
import { useFavoritesSync } from "../entities/task/hooks/useFavoritesSync";
import { useTasks } from "../entities/task/hooks/useTask";
import { useInfiniteScroll } from "../shared/hooks/useInfiniteScroll";
import { useTasksSync } from "../entities/task/hooks/useTasksSync";

export const TaskListPage = () => {
  const {
    items,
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
    showAddModal,
    setShowAddModal,
    showModal,
    setShowModal,
    showDelModal,
    setShowDelModal,
    handleAddTask,
    toggleFav,
    changeSearch,
    handleEditTask,
    handleDeleteTask,
    handleSortToggle,
    handleSortClear,
  } = useTasks();
  const { showScrollTop, scrollToTop } = useInfiniteScroll({onLoadMore: () => console.log("up")});
  useFavoritesSync();
  useTasksSync();
  return (
    <Container className="app-container">
      <h1 className="app-title">Менеджер задач</h1>
      <Toolbar
        search={search}
        favorites={favorites}
        onSearchChange={changeSearch}
        sort={sort}
        onSortToggle={handleSortToggle}
        onSortClear={handleSortClear}
        onAddTask={() => {
          setSelectedTask(null);
          setShowAddModal(true);
        }}
        onFavoriteSelect={(task) => {
          setSelectedTask(task);
          setShowModal(true);
        }}
      />

      <TaskList
        tasks={items}
        favorites={favorites}
        onToggleFavorite={toggleFav}
        onEdit={(task) => {
          setSelectedTask(task);
          setShowAddModal(true);
        }}
        onDelete={(task) => {
          setSelectedTask(task);
          setShowDelModal(true);
        }}
      />
      {items.length === 0 && <p className="text-center text-muted">Задач нет</p>}

      <ScrollToTopButton visible={showScrollTop} onClick={scrollToTop} />

      <AddTaskModal
        show={showAddModal}
        title={title}
        body={body}
        date={date}
        selectedTask={selectedTask}
        onChangeTitle={setTitle}
        onChangeDate={setDate}
        onChangeBody={setBody}
        onAdd={() => {
          setShowAddModal(false);
          handleAddTask(title, body, date)
        }}
        onEdit={() => {
          setShowAddModal(false);
          if (selectedTask) handleEditTask(selectedTask.id, title, body, date)
        }}
        onClose={() => setShowAddModal(false)}
      />
      <TaskModal
        task={selectedTask}
        show={showModal}
        onClose={() => setShowModal(false)}
        onRemove={(task) => {
          toggleFav(task);
          setShowModal(false);
        }}
      />
      <DelTaskModal
        task={selectedTask}
        show={showDelModal}
        onClose={() => setShowDelModal(false)}
        onRemove={(task) => {
          handleDeleteTask(task);
          setShowDelModal(false);
        }}
      />
    </Container>
  )
};
