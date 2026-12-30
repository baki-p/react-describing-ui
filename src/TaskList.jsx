import TaskCard from './TaskCard.jsx';
import Card from './Card.jsx';

export default function TaskList() {
  return (
    <>
      <Card>
        <p>全3件のタスク</p>
      </Card>
      <TaskCard
        title="牛乳を買う"
        iconUrl="/favicon.svg"
        dueDate={new Date(2026, 11, 27)}
        commentCount={0}
      />
      <TaskCard
        title="部屋を掃除する"
        status="進行中"
        iconUrl="/favicon.svg"
        dueDate={new Date(2026, 11, 28)}
        commentCount={2}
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