import { Link } from "react-router";

import { NumberPlate } from "../components/Badges";
import Timeline from "../components/Timeline";
import { useAuth } from "../context/AuthContext";

const EXAMPLE = [
  { id: 1, status: "pending", note: "Complaint submitted", created_at: "2026-09-06T03:20:00Z" },
  { id: 2, status: "in_progress", note: "Repair team assigned", created_at: "2026-09-08T05:00:00Z" },
  { id: 3, status: "resolved", note: "New cover installed", created_at: "2026-09-11T10:45:00Z" },
];

const STEPS = [
  { title: "Report it", text: "Say what is wrong and where. Choose a category and how urgent it is." },
  { title: "The city responds", text: "An admin reviews it and can add a note each time the status changes." },
  { title: "See the result", text: "Open your complaint at any time to see every step and its date." },
];

export default function Home() {
  const { user, isAdmin } = useAuth();

  return (
    <>
      <section className="bg-base-200">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-5xl font-stretch-75% lg:text-7xl">
              Tell the city what is broken. See when it is fixed.
            </h1>
            <p className="mt-5 max-w-lg text-lg">
              Report potholes, water problems, missed garbage and dark streets, then follow
              each complaint until it is closed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={user ? (isAdmin ? "/complaints" : "/complaints/new") : "/signup"}
                className="btn btn-primary btn-lg"
              >
                {isAdmin ? "Review complaints" : "Report a problem"}
              </Link>
              {!user && (
                <Link to="/login" className="btn btn-outline btn-primary btn-lg">
                  Log in
                </Link>
              )}
            </div>
          </div>

          <figure className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <NumberPlate id={205} large />
              <div>
                <p className="text-xl font-bold">Manhole cover is missing</p>
                <p>Green Road, Farmgate</p>
              </div>
            </div>
            <Timeline updates={EXAMPLE} />
            <figcaption className="mt-6 border-t border-base-300 pt-3 text-sm">
              An example of a complaint from start to finish
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <h2 className="text-3xl">How it works</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {STEPS.map(({ title, text }, index) => (
            <li key={title} className="flex gap-4">
              <div>
                <NumberPlate id={index + 1} />
              </div>
              <div>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
