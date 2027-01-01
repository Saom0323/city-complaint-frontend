import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <span className="plate px-6 pt-5 pb-3 text-6xl">404</span>
      <h1 className="text-3xl">There is no page at this address</h1>
      <Link to="/" className="btn btn-primary">
        Go to the home page
      </Link>
    </div>
  );
}
