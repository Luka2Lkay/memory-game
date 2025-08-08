function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      data-testid="winner-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-inherit bg-opacity-50"
    >
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex flex-col  justify-center items-center mb-4">
          <h2 className="text-lg font-semibold text-green-500">
            Congratulations!
          </h2>
          <h3 className="text-lg font-semibold mt-2 text-right text-gray-700">
            You won!
          </h3>
        </div>
        <div className="mb-4">{children}</div>
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
