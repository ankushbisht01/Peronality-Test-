import { useEffect, useState } from "react";
import Landing from "./components/Landing.jsx";
import Quiz from "./components/Quiz.jsx";
import Result from "./components/Result.jsx";
import TeacherView from "./components/TeacherView.jsx";
import { scoreAnswers, isValidType } from "./lib/scoring.js";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  const [stage, setStage] = useState("landing"); // landing | quiz | result
  const [name, setName] = useState("");
  const [result, setResult] = useState(null); // { type, letters } after finishing
  const [sharedType, setSharedType] = useState(null); // valid ?type= from a shared link

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Shared-link entry: /?type=ENFP&name=Aarav
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = (params.get("type") || "").toUpperCase();
    if (isValidType(t)) {
      setSharedType(t);
      setName(params.get("name") || "");
      setStage("result");
    }
  }, []);

  if (hash === "#teacher") return <TeacherView />;

  const startQuiz = (enteredName) => {
    // Clear any shared-link params so the fresh run has a clean URL.
    if (window.location.search) {
      window.history.replaceState({}, "", window.location.pathname);
    }
    if (enteredName) setName(enteredName);
    else if (sharedType) setName("");
    setSharedType(null);
    setResult(null);
    setStage("quiz");
  };

  const finishQuiz = (answers) => {
    const scored = scoreAnswers(answers);
    setResult(scored);
    setStage("result");
    window.scrollTo({ top: 0 });
  };

  if (stage === "quiz") return <Quiz onFinish={finishQuiz} />;

  if (stage === "result" && (result || sharedType)) {
    return (
      <Result
        type={result ? result.type : sharedType}
        letters={result ? result.letters : null}
        name={name}
        sharedMode={!result}
        onRetake={() => startQuiz(result ? name : "")}
      />
    );
  }

  return <Landing onStart={startQuiz} />;
}
