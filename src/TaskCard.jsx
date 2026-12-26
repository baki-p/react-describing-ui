const task = {
  title:	'牛乳を買う',
  status:	'未着手',
  iconUrl:	'/favicon.svg',
  dueDate:	new Date()
};

function formatDate(date) {
  return new Intl.DateTimeFormat(
    "ja-JP",
    {
      dateStyle: 'long',
      timeZone: 'Asia/Tokyo',
    }
  ).format(date)
}

export default function TaskCard() {
  return (
    <>
      <h2
        className="task-title"
        style={{
          color: 'orange'
        }}
      >
        {task.title}
      </h2>
      <img
        src={task.iconUrl}
        alt=""
        className="task-icon"
      />
      <p className="task-status" data-status="todo">
        {task.status}<br />
        期限：{formatDate(task.dueDate)}
      </p>
    </>
  );
}