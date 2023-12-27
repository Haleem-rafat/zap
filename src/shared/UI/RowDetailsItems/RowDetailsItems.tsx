const RowDetailsItems = ({ label, value }) => (
  <div>
    <p className="font-semibold text-black">{label}</p>
    <p className="min-w-[200px] pt-2 text-Grey-500">{value}</p>
  </div>
);

export default RowDetailsItems;
