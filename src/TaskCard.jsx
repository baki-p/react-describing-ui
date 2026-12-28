function formatDate(date) {
  return new Intl.DateTimeFormat(
    "ja-JP",
    {
      dateStyle: 'long',
      timeZone: 'Asia/Tokyo',
    }
  ).format(date)
}

export default function TaskCard({ title, status = "未着手", iconUrl = "/favicon.svg", dueDate }) {
  return (
    <>
      <h2
        className="task-title"
        style={{
          color: 'orange'
        }}
      >
        {title}
      </h2>
      <img
        src={iconUrl}
        alt=""
        className="task-icon"
      />
      <p className="task-status" data-status="todo">
        {status}<br />
        期限：{formatDate(dueDate)}
      </p>
    </>
  );
}