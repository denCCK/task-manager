import { useState } from "react";
import { Button, ListGroup } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import { getDeadlineStatus } from "../../shared/date/getDeadlineStatus";
import BadgeGroup from "./BadgeGroup";

interface Props {
  task: Task;
  isFavorite: boolean;
  onToggleFavorite: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onDelete: (task: Task) => void;
  onEdit: (task: Task) => void;
}

export default function Tasktem({
  task,
  isFavorite,
  onToggleFavorite,
  onToggleComplete,
  onDelete,
  onEdit,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <ListGroup.Item className="task-item border">
      <div className="task-header">
        <div className="task-title-container">
          <h3 className="task-title" style={{ maxWidth: "300px" }}>
            {task.title}
          </h3>
          <BadgeGroup task={task} />
        </div>
        <div className="button-panel border">
          <Button
            variant="outline"
            className="button-primary p-0 border-0"
            title={isFavorite ? "Убрать из избранного" : "Добавить в избранное"}
            onClick={() => onToggleFavorite(task)}
          >
            <i
              className={`bi bi-star${
                isFavorite ? "-fill fill" : ""
              } icon-star icon-lg d-flex`}
            ></i>
          </Button>
        </div>
      </div>
      <div
        className={`task-body ${!isOpen ? "folded" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <p className={`m-0 lead ${!isOpen ? "text-muted" : ""}`}>{task.body}</p>
      </div>
      <div className="task-footer">
        <Button
          onClick={() => {
            onToggleComplete(task);
          }}
        >
          {task.isComplete ? "Открыть задачу" : "Закрыть задачу"}
        </Button>
        <div className="button-panel border">
          <Button
            variant="outline"
            className="button-primary p-0 border-0"
            title={"Редактировать"}
            onClick={() => onEdit(task)}
          >
            <i className={`bi bi-pen icon-lg d-flex`}></i>
          </Button>
          <Button
            variant="outline"
            className="button-primary p-0 border-0"
            title={"Удалить"}
            onClick={() => onDelete(task)}
          >
            <i className={`bi bi-trash icon-lg d-flex`}></i>
          </Button>
        </div>
      </div>
    </ListGroup.Item>
  );
}
