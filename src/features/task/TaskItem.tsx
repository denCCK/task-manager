import { Button, ListGroup } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";

interface Props {
  task: Task;
  isFavorite: boolean;
  onToggleFavorite: (task: Task) => void;
  onDelete: (task: Task) => void;
  onEdit: (task: Task) => void;
}

export default function Tasktem({ task, isFavorite, onToggleFavorite, onDelete, onEdit }: Props) {
  return (
    <ListGroup.Item className="post-item border">
      <div className="post-header">
        <div className="post-title-container">
            <h5 className="post-title uppercase">{task.title}</h5>
            <p className="m-0">{new Date(task.date).toLocaleDateString('ru-RU')}</p>
        </div>
        <Button
          variant="outline"
          className="p-0 border-0"
          title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
          onClick={() => onToggleFavorite(task)}
        >
          <i
            className={`bi bi-star${isFavorite ? "-fill fill" : ""} icon-star icon-lg d-flex`}
          ></i>
        </Button>
      </div>
      <p className="m-0">{task.body}</p>
      <div className="post-footer">
      <Button
          variant="outline"
          className="button-primary p-0 border-0"
          title={"Редактировать"}
          onClick={() => onEdit(task)}
        >
          <i
            className={`bi bi-pen icon-lg d-flex`}
          ></i>
        </Button>
        <Button
          variant="outline"
          className="button-primary p-0 border-0"
          title={"Удалить"}
          onClick={() => onDelete(task)}
        >
          <i
            className={`bi bi-trash icon-lg d-flex`}
          ></i>
        </Button>
      </div>
    </ListGroup.Item>
  );
}