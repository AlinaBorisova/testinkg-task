import { App } from "src/App";
import { Provider } from "react-redux";
import { render, screen } from "@testing-library/react";
import ue from "@testing-library/user-event";
import { tasksSelector } from "src/store/taskSlice";
import { setupStore } from 'src/store/configureStore';


const userEvent = ue.setup({
  advanceTimers: jest.advanceTimersByTime,
});

it('проверка контракта', async () => {
  const testStore = setupStore();

  render(
    <Provider store={testStore}>
      <App />
    </Provider>
  );

  const inputEl = screen.getByRole('textbox');
  const addBtnEl = screen.getByAltText(/Добавить/i);

  await userEvent.clear(inputEl);
  await userEvent.type(inputEl, 'Первый заголовок');
  await userEvent.click(addBtnEl);

  await userEvent.type(inputEl, 'Второй заголовок');
  await userEvent.click(addBtnEl);

  const state = testStore.getState();

  expect(tasksSelector(state)).toContainEqual({
    id: expect.any(String),
    header: expect.any(String),
    done: expect.any(Boolean),
  })
})