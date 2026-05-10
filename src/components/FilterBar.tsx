import { useDispatch, useSelector } from "react-redux";
import { setFilter, selectCurrentFilter } from "src/store/taskSlice";

export const FilterBar = () => {
  const dispatch = useDispatch();
  const currentFilter = useSelector(selectCurrentFilter);

  const filters = [
    { id: 'all', name: 'Все' },
    { id: 'active', name: 'Активные' },
    { id: 'completed', name: 'Выполненные' }
  ];

  return (
    <div className="filters-container">
      {filters.map((f) => (
        <button
          key={f.id}
          className={currentFilter === f.id ? 'button filter-btn active' : 'button filter-btn'}
          onClick={() => dispatch(setFilter(f.id))}
        >
          {f.name}
        </button>
      ))}
    </div>
  );
}