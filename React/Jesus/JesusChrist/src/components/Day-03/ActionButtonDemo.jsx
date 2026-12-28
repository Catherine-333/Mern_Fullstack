import ActionButton from "./ActionButton";

const ActionButtonDemo = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4">
      <ActionButton variant="primary">Save</ActionButton>
      <ActionButton variant="danger">Delete</ActionButton>
    </div>
  );
};

export default ActionButtonDemo;
