import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ModelRecipe({ recipe }) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-5">Groq Recommends: </h2>

      <ReactMarkdown rehypePlugins={[remarkGfm]}>{recipe}</ReactMarkdown>
    </section>
  );
}
