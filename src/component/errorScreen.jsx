import { RotateCcw } from "lucide-react";
import errorIcon from "/icon-error.svg";
import SearchBar from "./searchBar";

function ErrorScreen() {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[60vh] text-white">
      {/* <div className="text-5xl mb-4">{errorIcon}</div> */}
      <img src={errorIcon} className="mt-[3rem] mb-4 w-10 h-10" />
      <h2 className="text-2xl font-semibold mb-2">Something went wrong</h2>
      <p className="text-neutral-400 mb-6">
        We couldn’t connect to the server (API error. Please try again in a few
        moments.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-neutral-700 hover:bg-neutral-600 transition"
      >
        <RotateCcw size={18} />
        Retry
      </button>
    </div>
  );
}

export default ErrorScreen;
