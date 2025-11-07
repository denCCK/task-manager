import { Button, Form } from "react-bootstrap";
import { Task } from "../../entities/task/model/task";
import { SortOrder } from "../../shared/config/constants";
import FavoritesDropdown from "./FavoritesDropdown";

interface Props {
  search: string;
  sort: string;
  favorites: any[];
  onSearchChange: (value: string) => void;
  onSortToggle: () => void;
  onSortClear: () => void;
  onAddTask: () => void;
  onFavoriteSelect: (post: Task) => void;
}

export default function Toolbar({
  search,
  sort,
  favorites,
  onSearchChange,
  onSortToggle,
  onSortClear,
  onAddTask,
  onFavoriteSelect,
}: Props) {

  return (
    <div className="toolbar border d-flex justify-content-between align-items-center gap-2">
      <div className="d-flex gap-2 align-items-center">
        <Button
          variant="outline"
          className="p-0 border-0"
          title="Добавить пост"
          onClick={onAddTask}
        >
          <i className="bi bi-plus-lg icon-lg"></i>
        </Button>
        <Form.Control
          type="text"
          placeholder="Поиск по заголовку"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <Button
          variant="outline"
          className="p-0 border-0"
          title={`Сортировать по ${
            sort !== SortOrder.DATE_DESC ? "алфавиту" : "обратному алфавиту"
          }`}
          onClick={onSortToggle}
        >
          <i className={`bi bi-sort-alpha-down${sort === SortOrder.DATE_DESC ? "-alt" : ""} icon-lg`}></i>
        </Button>
        {sort !== "default" && (
          <Button
            variant="outline"
            className="p-0 border-0"
            title="Убрать сортировку"
            onClick={onSortClear}
          >
            <i className="bi bi-x icon-lg"></i>
          </Button>
        )}
      </div>
      <FavoritesDropdown favorites={favorites} onSelect={onFavoriteSelect} />
    </div>
  );
}
