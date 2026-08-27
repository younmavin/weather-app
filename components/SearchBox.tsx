"use client";

import { useState } from "react";

interface Props {
  onSearch: (keyword: string) => void;
}

export default function SearchBox({ onSearch }: Props) {
  const [value, setValue] = useState("");

  function handleSubmit() {
    onSearch(value);
  }

  return (
    <div className="search-bx">
      <input
        type="text"
        id="ipt_ciity"
        placeholder="지역을 입력해 주세요."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSubmit();
        }}
      />
      <button id="btn_search" onClick={handleSubmit} type="button">
        <img src="/ico_search.png" alt="검색" />
      </button>
    </div>
  );
}
