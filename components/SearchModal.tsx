"use client";

import SearchBox from "@/components/SearchBox";

interface Props {
  open: boolean;
  onClose: () => void;
  onSearch: (keyword: string) => void;
}

export default function SearchModal({ open, onClose, onSearch }: Props) {
  if (!open) return null;

  function handleSearch(keyword: string) {
    onSearch(keyword);
    onClose();
  }

  return (
    <div className="search-modal-backdrop" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <p className="search-modal__title">지역 추가</p>
        <SearchBox onSearch={handleSearch} />
      </div>
    </div>
  );
}
