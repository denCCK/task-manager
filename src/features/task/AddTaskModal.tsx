import { useEffect } from "react";
import { Modal, Form, Button, FormSelect } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import { Priority } from "../../shared/config/constants";

interface Props {
  show: boolean;
  title: string;
  body: string;
  deadlineDate: string;
  priority: Priority;
  selectedTask?: Task | null;
  onChangeTitle: (title: string) => void;
  onChangeDeadlineDate: (deadlineDate: string) => void;
  onChangeBody: (body: string) => void;
  onChangePriority: (priority: Priority) => void;
  onAdd: () => void;
  onEdit: () => void;
  onClose: () => void;
}

export default function AddTaskModal({
  show,
  title,
  body,
  deadlineDate,
  priority,
  selectedTask,
  onChangeTitle,
  onChangeDeadlineDate,
  onChangeBody,
  onChangePriority,
  onAdd,
  onEdit,
  onClose,
}: Props) {
  const isEdit = Boolean(selectedTask);
  useEffect(() => {
    onChangeTitle(selectedTask ? selectedTask.title : "");
    onChangeBody(selectedTask ? selectedTask.body : "");
    onChangeDeadlineDate(
      selectedTask
        ? selectedTask.deadlineDate
        : new Date().toISOString().split("T")[0]
    );
    onChangePriority(selectedTask ? selectedTask.priority : Priority.MEDIUM);
  }, [selectedTask]);
  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {isEdit ? "Редактировать задачу" : "Новая задача"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form className="d-flex flex-column gap-2">
          <Form.Control
            type="text"
            placeholder="Задача"
            value={title}
            onChange={(e) => onChangeTitle(e.target.value)}
          />
          <Form.Control
            type="date"
            placeholder="Дата"
            value={deadlineDate}
            onChange={(e) => onChangeDeadlineDate(e.target.value)}
          />
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Описание"
            value={body}
            onChange={(e) => onChangeBody(e.target.value)}
          />
          <Form.Select
            aria-placeholder="Приоритет"
            value={priority}
            onChange={(e) => onChangePriority(e.target.value as Priority)}
          >
            {Object.values(Priority).map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Form.Select>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={isEdit ? onEdit : onAdd}>
          {isEdit ? "Сохранить изменения" : "Добавить задачу"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
