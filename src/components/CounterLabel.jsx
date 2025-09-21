function CounterLabel({ name, value }) {
  return (
    <div className="mb-1">
      <h3 className="text-lg font-semibold">{name}</h3>
      <p className="text-sm text-gray-600">Current Value: {value}</p>
    </div>
  );
}
export default CounterLabel;
