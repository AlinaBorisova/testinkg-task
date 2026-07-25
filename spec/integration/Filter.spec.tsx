import { render, screen } from "@testing-library/react";
import ue from "@testing-library/user-event";
import { App } from "src/App";
import { JestStoreProvider } from "../utils/JestStoreProvider";

describe('Список задач', () => {
    const userEvent = ue.setup({
        advanceTimers: jest.advanceTimersByTime,
    });

    // не содержит выполненные задачи
    // после нажатия на кнопку фильтрации
    it('с включенным фильтром', async () => {
        render(<App />, { wrapper: JestStoreProvider });

        const input = screen.getByPlaceholderText(/например, введите/i);
        const addBtn = screen.getByRole('button', { name: /Добавить/i });

        await userEvent.type(input, 'Task 1');
        await userEvent.click(addBtn);

        await userEvent.type(input, 'Task 2');
        await userEvent.click(addBtn);

        const checkboxes = screen.getAllByRole('checkbox');
        await userEvent.click(checkboxes[0]);

        const activeFilterBtn = screen.getByRole('button', { name: /активные/i });
        await userEvent.click(activeFilterBtn);

        expect(screen.queryByText('Task 1')).not.toBeInTheDocument();
        expect(screen.getByText('Task 2')).toBeInTheDocument();

    });

    // показывает как выполненные, так и не выполненные задачи
    // после повторного нажатия на кнопку фильтрации
    it('с выключенным фильтром (отображает все задачи при переключении на фильтр "Все")', async () => {
        render(<App />, {
            wrapper: JestStoreProvider,
        });

        const input = screen.getByPlaceholderText(/например, введите/i);
        const addBtn = screen.getByRole('button', { name: /Добавить/i });

        await userEvent.type(input, 'Task 1');
        await userEvent.click(addBtn);

        await userEvent.type(input, 'Task 2');
        await userEvent.click(addBtn);

        const checkboxes = screen.getAllByRole('checkbox');
        await userEvent.click(checkboxes[0]);

        const activeFilterBtn = screen.getByRole('button', { name: /активные/i });
        await userEvent.click(activeFilterBtn);
        expect(screen.getAllByRole('listitem')).toHaveLength(1);

        const allFilterBtn = screen.getByRole('button', { name: /все/i });
        await userEvent.click(allFilterBtn);

        const tasks = screen.getAllByRole('listitem');
        expect(tasks).toHaveLength(2);
    });

    it('показывает сообщение "Выполненных задач нет", если в списке нет завершенных задач', async () => {
        render(<App />, {
            wrapper: JestStoreProvider,
        });

        const input = screen.getByPlaceholderText(/например, введите/i);
        const addBtn = screen.getByRole('button', { name: /Добавить/i });

        await userEvent.type(input, 'Task 1');
        await userEvent.click(addBtn);

        const completedFilterBtn = screen.getByRole('button', { name: /выполненные/i });
        await userEvent.click(completedFilterBtn);

        expect(screen.queryByText('Task 1')).not.toBeInTheDocument();
        expect(await screen.findByText(/выполненных задач нет/i)).toBeInTheDocument();
    });
});
