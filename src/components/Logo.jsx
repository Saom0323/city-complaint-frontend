import { Link } from "react-router";

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 text-xl font-bold">
      <img src="/favicon.svg" alt="" className="size-8" />
      City Complaint
    </Link>
  );
}
