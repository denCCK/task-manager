import { ListGroup } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import { SortOrder } from "../../shared/config/constants";
import Tasktem from "./TaskItem";

interface Props {
  sort: SortOrder;
  tasks: Task[];
  favorites: Task[];
  onToggleFavorite: (task: Task) => void;
  onToggleComplete: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export default function TaskListColumn({
  sort,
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
          tasks.map((task, index) => {
            let prevDeadlineDate: string | null = null;
            if (index > 0) prevDeadlineDate = tasks[index - 1].deadlineDate;
            const showDivider =
              sort && (index === 0 || prevDeadlineDate !== task.deadlineDate);
            return (
              <div className="d-flex flex-column gap-2" key={task.id}>
                {showDivider && (
                  <div className="d-flex w-100">
                    <hr className="w-100"></hr>
                    <h3 className="w-100 text-center m-0">
                      {task.deadlineDate}
                    </h3>
                    <hr className="w-100"></hr>
                  </div>
                )}
                <Tasktem
                  task={task}
                  isFavorite={!!favorites.find((f) => f.id === task.id)}
                  onToggleFavorite={onToggleFavorite}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              </div>
            );
          })
        )}
      </ListGroup>
    </div>
  );
}
