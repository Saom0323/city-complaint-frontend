/** The frame around the login, signup and password forms. */
export default function AuthCard({ title, text, children }) {
  return (
    <div className="flex flex-1 items-center justify-center bg-base-200 px-4 py-10">
      <div className="w-full max-w-md rounded-box border border-base-300 border-t-8 border-t-primary bg-base-100 p-6 sm:p-8">
        <h1 className="text-3xl">{title}</h1>
        {text && <p className="mt-2">{text}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
