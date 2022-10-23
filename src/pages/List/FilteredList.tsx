import { Title } from "components/ui/typography/typography";
import React, { useState, useEffect, useRef, useMemo } from "react";

const FilteredList = () => {
  const [items, setItems] = useState<Array<string>>([]);
  const [query, setQuery] = useState<string>("");
  const inputRef = useRef() as React.MutableRefObject<any>;

  const filteredItems = useMemo(() => {
    return items.filter((item: string) => {
      return item.toLowerCase().includes(query.toLowerCase());
    });
  }, [items, query]);

  function onSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();

    const value = inputRef?.current.value;
    if (value === "") return;
    setItems((prev: any) => {
      return [...prev, value];
    });

    inputRef.current.value = "";
  }
  return (
    <>
      хайлт:
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="хайх"
      />
      <form onSubmit={onSubmit}>
        New Item: <input ref={inputRef} type="text" />
        <button type="submit">нэмэх</button>
      </form>
      <Title text="Items:" />
      {filteredItems.map((item) => (
        <div>{item}</div>
      ))}
    </>
  );
};

export default FilteredList;
