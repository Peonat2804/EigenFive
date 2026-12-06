const labels = {
  doc: "From your documents",
  answer: "From your answer",
  inferred: "Inferred",
  confirm: "Please confirm",
};

export default function ConfidenceTag({ level }) {
  return <span className={`tag tag-${level}`}>{labels[level]}</span>;
}