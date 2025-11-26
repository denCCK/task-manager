import { Badge } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import { Priority } from "../../shared/config/constants";
import { getDeadlineStatus } from "../../shared/date/getDeadlineStatus";

interface Props {
  task: Task;
}

export default function BadgeGroup({ task }: Props) {
  const diffDays = getDeadlineStatus(task.deadlineDate);

  const priorityColor =
    task.priority === Priority.HIGH
      ? "danger"
      : task.priority === Priority.MEDIUM
      ? "warning"
      : "success";

  const statusColor = task.isComplete ? "success" : "warning";
  const statusText = task.isComplete ? "Закрыта" : "Открыта";

  const deadlineColor =
    diffDays > 0 ? "success" : diffDays === 0 ? "warning" : "danger";
  const deadlineDate = new Date(task.deadlineDate).toLocaleDateString("ru-RU");
  const deadlineText =
    diffDays > 0
      ? `Осталось ${diffDays} дней`
      : diffDays === 0
      ? "Дедлайн сегодня"
      : `Опоздание на ${Math.abs(diffDays)} дней`;

  return (
    <div className="badge-container">
      <Badge bg={priorityColor}>
        <h6 className="m-0">{task.priority}</h6>
      </Badge>
      <Badge bg={statusColor}>
        <h6 className="m-0">{statusText}</h6>
      </Badge>
      <Badge bg={deadlineColor}>
        <h6 className="m-0">
          До {deadlineDate} ({deadlineText})
        </h6>
      </Badge>
    </div>
  );
}
