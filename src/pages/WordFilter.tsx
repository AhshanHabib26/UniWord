import { useState, type ChangeEvent, type FC } from "react";
import { toast } from "sonner";

interface OutputBoxProps {
  label: string;
  value: string[];
  color: "red" | "green";
}

const OutputBox: FC<OutputBoxProps> = ({ label, value, color }) => {
  const colors = {
    red: {
      bg: "bg-red-50",
      border: "border-red-100",
      text: "text-red-500",
      button: "bg-red-500 hover:bg-red-600",
      outline: "focus:outline-red-200",
    },
    green: {
      bg: "bg-green-50",
      border: "border-green-100",
      text: "text-green-500",
      button: "bg-green-500 hover:bg-green-600",
      outline: "focus:outline-green-200",
    },
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(value.join(", ")).then(() => {
      toast.success("Copied to clipboard!");
    });
  };

  return (
    <div
      className={`p-3 border rounded-lg shadow-md ${colors[color].bg} ${colors[color].border} mb-4`}
    >
      <div className="flex items-center justify-between mb-2">
        <label className={`block font-semibold ${colors[color].text}`}>
          {label}
        </label>
        <button
          onClick={handleCopy}
          className={`${colors[color].button} text-white px-3 py-1 rounded transition cursor-pointer`}
        >
          Copy
        </button>
      </div>
      <textarea
        rows={color === "red" ? 2 : 5}
        value={value.join(", ")}
        readOnly
        className={`w-full p-3 border rounded-md ${colors[color].bg} ${colors[color].border} ${colors[color].outline}`}
      />
    </div>
  );
};

export default function WordFilter() {
  const [inputText, setInputText] = useState<string>("");
  const [repeatedWords, setRepeatedWords] = useState<string[]>([]);
  const [uniqueWords, setUniqueWords] = useState<string[]>([]);

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setInputText(text);

    const words = text
      .split(",")
      .map((w) => w.trim())
      .filter(Boolean);

    const seen = new Set<string>();
    const duplicates = new Set<string>();
    const unique: string[] = [];

    words.forEach((word) => {
      const lower = word.toLowerCase();
      if (seen.has(lower)) duplicates.add(word);
      else {
        seen.add(lower);
        unique.push(word);
      }
    });

    setRepeatedWords(Array.from(duplicates));
    setUniqueWords(unique);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 my-3 w-full">
      <h1 className="text-3xl font-bold text-center mb-4">
        <span className="text-green-500">UniWord</span> - Word{" "}
        <span className="text-green-500">Filter</span> App
      </h1>

      <div className="mb-4 p-4 border rounded-lg shadow-md bg-white border-gray-100">
        <label className="block font-semibold mb-3">All Words:</label>
        <textarea
          rows={6}
          value={inputText}
          onChange={handleInputChange}
          placeholder="Enter words separated by comma..."
          className="w-full p-3 border rounded-md border-gray-200 focus:outline-gray-300"
        />
      </div>

      <OutputBox label="Repeated Words:" value={repeatedWords} color="red" />
      <OutputBox
        label="Final Output (Unique Words):"
        value={uniqueWords}
        color="green"
      />
    </div>
  );
}
