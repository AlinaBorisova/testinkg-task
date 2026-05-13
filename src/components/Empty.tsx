interface Props {
  message: string | undefined,
}

export const Empty = ({ message }: Props) => {
  return (
    <div className="empty-wrapper">
      {message || "Вы пока не создали ни одной задачи. Давайте что-нибудь запланируем?"}
    </div>
  );
};
