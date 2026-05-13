import { useDispatch, useSelector } from "react-redux";
import { Empty } from "src/components/Empty";
import { List } from "src/components/List";
import { deleteTask, selectVisibleTasks, toggleTask, selectCurrentFilter } from "src/store/taskSlice";

export const TaskList = () => {
  const items = useSelector(selectVisibleTasks);
  const filter = useSelector(selectCurrentFilter)
  const dispatch = useDispatch();

  const handleDelete = (id: Task["id"]) => {
    dispatch(deleteTask(id));
  };

  const handleToggle = (id: Task["id"]) => {
    dispatch(toggleTask(id));
  };
  
  const getEmptyMessage = () => {
    if (filter === 'completed') return "Выполненных задач нет";
    if (filter === 'active') return "Активных задач нет";
    return undefined;
  };

  return items.length > 0 ? (
    <List items={items} onDelete={handleDelete} onToggle={handleToggle} />
  ) : (
    <Empty message={getEmptyMessage()} />
  );
};
