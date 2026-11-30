import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearToast, hideToast } from "../../features/ui/toast/toastSlice";

function Toast() {
  const dispatch = useDispatch();
  const { open, message, severity } = useSelector((state) => state.toast);

  useEffect(() => {
    if (!open) return undefined;

    const timeoutId = window.setTimeout(() => {
      dispatch(hideToast());
      dispatch(clearToast());
    }, 3000);

    return () => window.clearTimeout(timeoutId);
  }, [dispatch, open, message]);

  const getBorderColor = () => {
    switch (severity || "info") {
      case "success":
        return "border-emerald-500/30 text-emerald-400";
      case "warning":
        return "border-amber-500/30 text-amber-400";
      case "error":
        return "border-rose-500/30 text-rose-400";
      default:
        return "border-primary/30 text-primary";
    }
  };

  if (!open) return null;

  return (
    <div
      role="status"
      className="fixed top-6 right-6 z-[99999] max-w-[calc(100vw-3rem)]"
    >
      <div
        className={`
          flex items-center gap-3
          rounded-2xl py-3.5 px-5
          bg-bg-surface/70 backdrop-blur-md
          border shadow-2xl
          font-medium text-sm sm:text-base
          text-text-muted transition-all duration-300
          ${getBorderColor()}
        `}
      >
        <span>{message}</span>
        <button
          type="button"
          aria-label="Close notification"
          onClick={() => {
            dispatch(hideToast());
            dispatch(clearToast());
          }}
          className="ml-2 cursor-pointer text-lg leading-none opacity-70 transition-opacity hover:opacity-100"
        >
          x
        </button>
      </div>
    </div>
  );
}

export default Toast;