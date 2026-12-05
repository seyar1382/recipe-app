import react from "../assets/react.svg";

export default function Header() {
  return (
    <header className="flex gap-2.5 justify-center items-center bg-(--card) h-20">
      <img src={react} alt="vite logo" className="w-10" />
      <h1 className="text-(--text-h) text-3xl">Chef Claude</h1>
    </header>
  );
}
