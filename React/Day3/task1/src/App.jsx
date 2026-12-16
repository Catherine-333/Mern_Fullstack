
const Card = ({ title, children }) => {
  return (
    <div className="rounded-lg border bg-white p-4 shadow-md">
      <h2 className="text-xl font-bold">{title}</h2>
      {children}
    </div>
  );
};

const App = () => {
  return (
    <main className="flex flex-wrap gap-4 p-4">
      <Card title="Student Details">
        <p>Name: Catherine</p>
        <p>Course: Mern</p>
      </Card>

      <Card title="Class Timing">
        <p>12 PM to 2 PM</p>
      </Card>
    </main>
  );
};

export default App