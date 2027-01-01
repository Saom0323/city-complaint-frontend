/** A white box with a title, and optional content on the right of the title. */
export default function Panel({ title, action, className = "", children }) {
  return (
    <section
      className={`min-w-0 rounded-box border border-base-300 bg-base-100 p-5 ${className}`}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
