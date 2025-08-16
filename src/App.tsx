import { Toaster } from "sonner";
import WordFilter from "./pages/WordFilter";

export default function App() {
  return (
    <div>
      <Toaster position="top-right" richColors />
      <WordFilter />
    </div>
  );
}
