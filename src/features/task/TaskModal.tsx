import { Modal, Button } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";

interface Props {
  task: Task | null;
  show: boolean;
  onClose: () => void;
  onRemove: (task: Task) => void;
}

export default function TaskModal({ task, show, onClose, onRemove }: Props) {
  if (!task) return null;
  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title className="task-title">
          {task.title} от {task.deadlineDate}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="task-title">{task.body}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="danger" onClick={() => onRemove(task)}>
          <i className="bi bi-trash me-2"></i>Удалить из избранного
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
