import { Item } from "./Item";

type Props = {
  items: Task[];
  onDelete: (id: Task["id"]) => void;
  onToggle: (id: Task["id"]) => void;
};

export const List = ({ items, onDelete, onToggle }: Props) => {

  const activeTasks = items.filter(t => !t.done).slice(0, 10);
  const completedTasks = items.filter(t => t.done);
  const displayItems = [...activeTasks, ...completedTasks];

  return (
    <ul className="task-list tasks">
      {displayItems.map((item) => (
        <Item
          {...item}
          key={item.id}
          onDelete={onDelete}
          onToggle={onToggle} />
      ))}
    </ul>
  )
};
