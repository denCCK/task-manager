import { Tab, Tabs } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import { SortOrder } from "../../shared/config/constants";
import TaskListColumn from "./TaskListColumn";

interface Props {
  tasks: Task[];
  favorites: Task[];
  sort: SortOrder;
  onToggleFavorite: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskList({
  tasks,
  favorites,
  sort,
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
            sort={sort}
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
            sort={sort}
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
            sort={sort}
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
