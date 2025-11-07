import { Provider } from "react-redux";
import { TaskListPage } from "../pages/TaskListPage";
import { store } from "./store";

export const App = () => (
  <Provider store={store}>
    <TaskListPage />
  </Provider>
);


export default App
