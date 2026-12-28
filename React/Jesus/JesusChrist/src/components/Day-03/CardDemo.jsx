const Card = ({ title, children }) => {
  return (
    <div className="min-w-[220px] rounded-lg border border-slate-200 bg-white p-5 shadow-md">
      <h2 className="mb-2 text-xl font-bold text-slate-800">{title}</h2>
      <div className="space-y-1 text-slate-600">{children}</div>
    </div>
  );
};

const CardDemo = () => {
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

export default CardDemo;
