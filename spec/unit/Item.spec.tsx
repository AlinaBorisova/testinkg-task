import { Item } from "src/components/Item";
import { render, screen } from "@testing-library/react";
import ue from '@testing-library/user-event';

describe('Элемент списка задач', () => {
    const userEvent = ue.setup({
        advanceTimers: jest.advanceTimersByTime
    });

    it('название не должно быть больше 32 символов', () => {
        const longTitle = "Эта строка точно больше тридцати двух символов";
        const mockDelete = jest.fn();
        const mockToggle = jest.fn();
        const shortTitle = longTitle.slice(0, 32);

        render(
            <Item
                id="1"
                header={longTitle}
                done={false}
                onDelete={mockDelete}
                onToggle={mockToggle}
            />
        );

        expect(screen.getByText(shortTitle)).toBeInTheDocument();
        expect(screen.queryByText(longTitle)).not.toBeInTheDocument();
    });

    it('название не должно быть пустым', () => {
        const mockDelete = jest.fn();
        const mockToggle = jest.fn();
        render(
            <Item
                id="1"
                header=""
                done={false}
                onDelete={mockDelete}
                onToggle={mockToggle}
            />
        );

        expect(screen.getByText("Без названия")).toBeInTheDocument();
    });

    it('нельзя удалять невыполненные задачи', () => {
        const mockDelete = jest.fn();
        const mockToggle = jest.fn();
        render(
            <Item
                id="1"
                header=""
                done={false}
                onDelete={mockDelete}
                onToggle={mockToggle}
            />
        );

        expect(screen.getByRole('button', { name: /Удалить/i })).toBeDisabled();
    });

    it('при нажатии на текст задачи (или на чекбокс) вызывается функция onToggle', async () => {
        const mockDelete = jest.fn();
        const mockToggle = jest.fn();

        render(
            <Item
                id="1"
                header=""
                done={false}
                onDelete={mockDelete}
                onToggle={mockToggle}
            />
        );

        const checkbox = screen.getByRole('checkbox');
        await userEvent.click(checkbox);

        expect(mockToggle).toHaveBeenCalledWith('1');
    });

    it('отображает текст зачеркнутым, если задача выполнена', () => {
        const mockDelete = jest.fn();
        const mockToggle = jest.fn();

        const { container } = render(
            <Item
                id="1"
                header="Выполненная задача"
                done={true}
                onDelete={mockDelete}
                onToggle={mockToggle}
            />
        );

        const strikeElement = container.querySelector('s');
        expect(strikeElement).toBeInTheDocument();
        expect(strikeElement?.textContent).toBe("Выполненная задача");
    });
});