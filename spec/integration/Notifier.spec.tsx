import { render, screen } from "@testing-library/react";
import { Notifier } from "src/components/Notifier";
import ue from "@testing-library/user-event";
import { App } from "src/App";
import { JestStoreProvider } from "../utils/JestStoreProvider";

describe('Оповещение при вополнении задачи', () => {
    const userEvent = ue.setup({
        advanceTimers: jest.advanceTimersByTime,
    });

    it('появляется и содержит заголовок задачи', async () => {
        render(<App />, {
            wrapper: JestStoreProvider,
        });

        const input = screen.getByPlaceholderText(/например, введите/i);
        const addBtn = screen.getByRole('button', { name: /Добавить/i });

        await userEvent.type(input, 'Task 1');
        await userEvent.click(addBtn);

        const checkboxes = screen.getAllByRole('checkbox');
        await userEvent.click(checkboxes[0]);

        expect(await screen.findByText(/Задача "Task 1" завершена/i)).toBeInTheDocument();
    });

    it.todo('одновременно может отображаться только одно');
});