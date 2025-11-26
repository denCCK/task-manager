import { ListGroup } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import Tasktem from "./TaskItem";

interface Props {
  title: string;
  tasks: Task[];
  favorites: Task[];
  onToggleFavorite: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskListColumn({
  title,
  tasks,
  favorites,
  onToggleFavorite,
  onToggleComplete,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="task-list-col-container">
      {/* <h3 className="m-0">{title}</h3> */}
      <ListGroup className="task-list-col">
        {tasks.length === 0 ? (
          <h3 className="text-center text-muted">Нет задач</h3>
        ) : (
          tasks.map((task) => (
            <Tasktem
              key={task.id}
              task={task}
              isFavorite={!!favorites.find((f) => f.id === task.id)}
              onToggleFavorite={onToggleFavorite}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </ListGroup>
    </div>
  );
}
