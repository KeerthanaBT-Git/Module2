import { useMemo, useState } from "react";
import type { ComponentInfo, Category } from "../types";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import ComponentCard from "./ComponentCard";

interface GalleryProps {
  components: ComponentInfo[];
}

export default function Gallery({ components }: GalleryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(
    "All"
  );

  // 1) Filter by category first
  const categoryFiltered = useMemo(() => {
    if (selectedCategory === "All") return components;
    return components.filter((c) => c.category === selectedCategory);
  }, [components, selectedCategory]);

  // 2) Then filter by search (case-insensitive name + description)
  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return categoryFiltered;

    return categoryFiltered.filter((comp) => {
      const name = (comp.name ?? "").toLowerCase();
      const desc = (comp.description ?? "").toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }, [categoryFiltered, searchQuery]);
  const clearFilters = () => {
    setSearchQuery("");

    setSelectedCategory("All");
  };
  return (
    <div className="gallery">
      <div className="gallery-controls">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <CategoryFilter
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      <div className="gallery-results" aria-live="polite">
        <p className="result-count">
          {filtered.length === components.length &&
          !searchQuery &&
          selectedCategory === "All"
            ? `Showing ${components.length} components`
            : `Showing ${filtered.length} of ${components.length} components`}
        </p>
      </div>

      <div className="gallery-grid">
        {filtered.map((comp) => (
          <ComponentCard key={comp.id} info={comp} />
        ))}
      </div>
      <div className="gallery-grid">
        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>No components found matching your filters.</p>
            <button onClick={clearFilters}>Clear Filters</button>
          </div>
        ) : (
          filtered.map((comp) => <ComponentCard key={comp.id} info={comp} />)
        )}
      </div>
    </div>
  );
}
