import { Badge, Button, ListGroup } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import { Priority } from "../../shared/config/constants";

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
  return (
    <ListGroup.Item className="task-item border">
      <div className="task-header">
        <div className="task-title-container">
          <h5 className="task-title uppercase" style={{ maxWidth: "300px" }}>
            {task.title}
          </h5>
          <div className="badge-container">
            <Badge
              bg={
                task.priority === Priority.HIGH
                  ? "danger"
                  : task.priority === Priority.MEDIUM
                  ? "warning"
                  : "success"
              }
            >
              <h6 className="m-0">{task.priority}</h6>
            </Badge>
            <Badge bg={task.isComplete ? "success" : "warning"}>
              <h6 className="m-0">{task.isComplete ? "Закрыта" : "Открыта"}</h6>
            </Badge>
            <Badge bg={"success"}>
              {/*Зависимость цвета бэйджа от времени до дедлайна*/}
              <h6 className="m-0">
                До {new Date(task.deadlineDate).toLocaleDateString("ru-RU")}
              </h6>
            </Badge>
          </div>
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
      <div className="d-flex">
        <p className="m-0">{task.body}</p>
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
