export default function TaskCard() {
    return (
        <>
            <h2 className="task-title">牛乳を買う</h2>
            <img
                src="/favicon.svg"
                alt=""
                className="task-icon"
            />
            <p className="task-status" data-status="todo">
                未着手<br />
                期限：今日
            </p>
        </>
    );
}