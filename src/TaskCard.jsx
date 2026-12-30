import Card from './Card.jsx';

function formatDate(date) {
  return new Intl.DateTimeFormat(
    "ja-JP",
    {
      dateStyle: 'long',
      timeZone: 'Asia/Tokyo',
    }
  ).format(date)
}

export default function TaskCard({ title, status = "未着手", iconUrl = "/favicon.svg", dueDate, commentCount }) {
  let statusMessage;

  if (status === '完了') {
    statusMessage = (
      <p>お疲れさまでした！</p>
    );
  } else if (status === '進行中') {
    statusMessage = (
      <p><strong>作業中です</strong></p>
    );
  } else {
    statusMessage = (
      <p>まだ始めていません</p>
    );
  }

  return (
    <Card>
      <h2
        className="task-title"
        style={{
          color: status === '完了' ? 'gray': 'orange'
        }}
      >
        {status === '完了' && '✅ '}{title}
      </h2>
      <img
        src={iconUrl}
        alt=""
        className="task-icon"
      />
      <p className="task-status" data-status="todo">
        {status ?? '未着手'}<br />
        期限：{formatDate(dueDate)}
      </p>
      {statusMessage}
      {1 <= commentCount && (
        <p>コメント：{commentCount}件</p>
      )}
    </Card>
  );
}