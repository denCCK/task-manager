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
        <Modal.Title className="post-title">{task.title} от {task.date}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>{task.body}</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="danger" onClick={() => onRemove(task)}>
          <i className="bi bi-trash me-2"></i>Удалить из избранного
        </Button>
      </Modal.Footer>
    </Modal>
  );
}