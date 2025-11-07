import { useEffect } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";

interface Props {
  show: boolean;
  title: string;
  body: string;
  date: string;
  selectedTask?: Task | null;
  onChangeTitle: (title: string) => void;
  onChangeDate: (date: string) => void;
  onChangeBody: (body: string) => void;
  onAdd: () => void;
  onEdit: () => void;
  onClose: () => void;
}

export default function AddTaskModal({
  show,
  title,
  body,
  date,
  selectedTask,
  onChangeTitle,
  onChangeDate,
  onChangeBody,
  onAdd,
  onEdit,
  onClose,
}: Props) {
  const isEdit = Boolean(selectedTask);
  useEffect(() => {
    if (selectedTask) {
      onChangeTitle(selectedTask?.title);
      onChangeBody(selectedTask?.body);
      onChangeDate(selectedTask?.date);
    } else {
      onChangeTitle("");
      onChangeBody("")
      onChangeDate(new Date().toISOString().split('T')[0]);
    }
  }, [selectedTask])
  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>{isEdit ? "Редактировать задачу" : "Новая задача"}</Modal.Title>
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
            value={date}
            onChange={(e) => onChangeDate(e.target.value)}
          />
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Описание"
            value={body}
            onChange={(e) => onChangeBody(e.target.value)}
          />
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={isEdit ? onEdit : onAdd}>
          <i className="bi bi-check-circle me-2"></i>
          {isEdit ? "Сохранить изменения" : "Добавить задачу"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}