const inputStyle =
  "mt-1 w-full rounded-sm border border-slate-300 px-3 py-2 text-base outline-none focus:border-navy sm:text-xs";

// Name and text inputs for a new widget. AddWidgetModal keeps the values.
export default function NewWidgetForm({
  categoryName,
  name,
  text,
  onNameChange,
  onTextChange,
}) {
  return (
    <div className="space-y-3 rounded-sm border border-slate-200 p-3 text-xs">
      <p className="text-slate-600">
        New widget for <strong>{categoryName}</strong>
      </p>
      <label className="block font-medium">
        Widget name
        <input
          autoFocus
          value={name}
          onChange={(event) => onNameChange(event.target.value)}
          maxLength={60}
          className={inputStyle}
        />
      </label>
      <label className="block font-medium">
        Widget text
        <textarea
          value={text}
          onChange={(event) => onTextChange(event.target.value)}
          rows={3}
          maxLength={300}
          className={inputStyle}
        />
      </label>
    </div>
  );
}
