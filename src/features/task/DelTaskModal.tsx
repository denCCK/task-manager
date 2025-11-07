import { Modal, Button } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";

interface Props {
  task: Task | null;
  show: boolean;
  onClose: () => void;
  onRemove: (task: Task) => void;
}

export default function DelTaskModal({ task, show, onClose, onRemove }: Props) {
  if (!task) return null;
  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title className="post-title uppercase">Удаление задачи</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Вы действительно хотите удалить задачу?</p>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="danger" onClick={() => onRemove(task)}>
          <i className="bi bi-trash me-2"></i>Удалить
        </Button>
      </Modal.Footer>
    </Modal>
  );
}