import { ListGroup } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import Tasktem from "./TaskItem";

interface Props {
  tasks: Task[];
  favorites: Task[];
  onToggleFavorite: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskList({ tasks, favorites, onToggleFavorite, onEdit, onDelete }: Props) {
  return (
    <ListGroup className="post-list">
      {tasks.map((task) => (
        <Tasktem
          key={task.id}
          task={task}
          isFavorite={!!favorites.find((f) => f.id === task.id)}
          onToggleFavorite={onToggleFavorite}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ListGroup>
  );
}
