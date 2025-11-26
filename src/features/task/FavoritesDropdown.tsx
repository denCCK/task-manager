import { Dropdown, Badge } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";

interface Props {
  favorites: Task[];
  onSelect: (task: Task) => void;
}

export default function FavoritesDropdown({ favorites, onSelect }: Props) {
  return (
    <Dropdown>
      <Dropdown.Toggle variant="primary">
        <i className="bi bi-star me-1"></i>Избранное{" "}
        <Badge bg="light" text="dark">
          {favorites.length}
        </Badge>
      </Dropdown.Toggle>
      <Dropdown.Menu style={{ maxWidth: "300px" }}>
        {favorites.length === 0 && (
          <Dropdown.Item disabled>Пусто</Dropdown.Item>
        )}
        {favorites.map((task) => (
          <Dropdown.Item key={task.id} onClick={() => onSelect(task)}>
            <div className="task-title">{task.title}</div>
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
}
