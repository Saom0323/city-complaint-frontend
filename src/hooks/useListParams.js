import { useSearchParams } from "react-router";

/** Keep search, filters, sorting and page in the URL, so Back and reload work. */
export default function useListParams(defaults) {
  const [searchParams, setSearchParams] = useSearchParams();

  function read(source) {
    const values = { page: 1, page_size: 10, ...defaults };
    for (const name of Object.keys(values)) {
      if (source.has(name)) values[name] = source.get(name);
    }
    return values;
  }
  const params = read(searchParams);

  function update(changes) {
    // Read the address bar, because `params` can be old after two quick changes.
    const current = read(new URLSearchParams(window.location.search));
    const next = { ...current, page: 1, ...changes };
    const changed = Object.entries(next).filter(
      ([name, value]) => value !== "" && String(value) !== String(defaults[name] ?? ""),
    );
    const isDefaultPage = ([name, value]) =>
      (name === "page" && Number(value) === 1) ||
      (name === "page_size" && Number(value) === 10);
    setSearchParams(Object.fromEntries(changed.filter((entry) => !isDefaultPage(entry))));
  }

  // The API rejects empty values such as "status=", so leave them out.
  const query = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== ""),
  );
  const ignored = ["page", "page_size", "sort_by", "order"];
  const isFiltered = Object.keys(query).some((name) => !ignored.includes(name));

  return { params, query, update, isFiltered, clear: () => setSearchParams({}) };
}
