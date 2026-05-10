import "./styles.css";
import { NewTaskBar } from "./modules/NewTaskBar";
import { TaskList } from "./modules/TaskList";
import { NotifierContainer } from "./modules/NotifierContainer";
import { FilterBar } from "./components/FilterBar";


export const App = () => {
  return (
    <div className="root-container">
      <h3>Список задач</h3>
      <NewTaskBar />
      <FilterBar />
      <TaskList />
      <NotifierContainer />
    </div>
  );
};
