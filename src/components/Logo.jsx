import { Link } from "react-router";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-xl font-bold">
      <img src="/logo.png" alt="" className="size-10 rounded-field bg-white p-0.5" />
      City Complaint
    </Link>
  );
}
