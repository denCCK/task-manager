import { Tab, Tabs } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import TaskListColumn from "./TaskListColumn";

interface Props {
  tasks: Task[];
  favorites: Task[];
  onToggleFavorite: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskList({
  tasks,
  favorites,
  onToggleFavorite,
  onToggleComplete,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="task-list">
      <Tabs className="task-tabs nav-fill">
        <Tab eventKey={"all"} title="Все">
          <TaskListColumn
            title="Незавершенные задачи"
            tasks={tasks}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </Tab>
        <Tab eventKey={"incompleted"} title="Незавершенные">
          <TaskListColumn
            title="Незавершенные задачи"
            tasks={tasks.filter((task) => !task.isComplete)}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </Tab>
        <Tab eventKey={"completed"} title="Завершенные">
          <TaskListColumn
            title="Завершенные задачи"
            tasks={tasks.filter((task) => task.isComplete)}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </Tab>
      </Tabs>
    </div>
  );
}
