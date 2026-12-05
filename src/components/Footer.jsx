import vite from "../assets/vite.svg";
import react from "../assets/react.svg";

export default function Footer() {
  return (
    <div className="flex gap-4 mt-10.5 items-center justify-center">
      <img src={vite} alt="Vite logo" width="50px" />
      <img src={vite} alt="Vite logo" width="50px" />
      <img src={react} alt="React logo" width="50px" />
    </div>
  );
}
