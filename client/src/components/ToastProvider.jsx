
import { Toaster } from "react-hot-toast";

function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          borderRadius: "10px",
          background: "#222",
          color: "#fff",
        },
      }}
    />
  );
}

export default ToastProvider;
