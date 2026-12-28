import TaskCard from './TaskCard.jsx';

export default function TaskList() {
  return (
    <>
      <TaskCard
        title="牛乳を買う"
        iconUrl="/favicon.svg"
        dueDate={new Date(2026, 11, 27)}
      />
      <TaskCard
        title="部屋を掃除する"
        status="進行中"
        iconUrl="/favicon.svg"
        dueDate={new Date(2026, 11, 28)}
      />
      <TaskCard
        title="本を返す"
        status="完了"
        iconUrl="/favicon.svg"
        dueDate={new Date(2026, 11, 30)}
      />
    </>
  );
}