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

    it('одновременно может отображаться только одно', async () => {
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
        await userEvent.click(checkboxes[1]);

        expect(await screen.findByText(/Задача "Task 2" завершена/i)).toBeInTheDocument();
        expect(screen.queryByText(/Задача "Task 1" завершена/i)).not.toBeInTheDocument();

        const notifications = document.querySelectorAll('.notifier-wrapper');
        expect(notifications).toHaveLength(1);
    });
});