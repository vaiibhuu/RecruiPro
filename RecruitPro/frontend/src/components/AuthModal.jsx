import "./AuthModal.css";

function AuthModal({ children, onClose }) {
  return (
    <div className="modalOverlay">
      
      {/* CLOSE BUTTON */}
      <button className="closeBtn" onClick={onClose}>
        ✖
      </button>

      <div className="modalBox">
        {children}
      </div>

    </div>
  );
}

export default AuthModal;