// Cancel and submit buttons shown at the bottom of both modals.
export default function ModalButtons({ submitText, onCancel }) {
  return (
    <div className="mt-auto flex justify-end gap-3 border-t border-slate-200 p-4">
      <button
        type="button"
        onClick={onCancel}
        className="cursor-pointer rounded-md border border-navy-dark px-6 py-2 text-sm font-medium text-navy-dark hover:bg-slate-100"
      >
        Cancel
      </button>
      <button
        type="submit"
        className="cursor-pointer rounded-md bg-navy-dark px-6 py-2 text-sm font-medium text-white hover:bg-navy"
      >
        {submitText}
      </button>
    </div>
  );
}
