import PropTypes from 'prop-types';

const Modal = ({ message, type, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-sm w-full">
        <h2 className={`text-xl font-bold ${type === 'success' ? 'text-green-500' : 'text-red-500'}`}>{message}</h2>
        <button 
          className="mt-4 bg-teal-600 text-white py-2 px-4 rounded-full"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
};

// Prop validation for Modal component
Modal.propTypes = {
  message: PropTypes.string.isRequired,   // message should be a string and required
  type: PropTypes.oneOf(['success', 'error']).isRequired,  // type can only be 'success' or 'error', and is required
  onClose: PropTypes.func.isRequired      // onClose should be a function and required
};

export default Modal;
