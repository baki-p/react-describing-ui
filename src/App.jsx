import Avatar from './Avatar.jsx';

function Card({ children}) {
  return (
    <div className="">
      {children}
    </div>
  );
}

export default function TodoList() {
  return (
    <Card>
      <Avatar
        size={100}
        person={{
          name: 'Katsuko Saruhashi',
          imageId: 'YfeOqp2'
        }}
      />
    </Card>
  );
}