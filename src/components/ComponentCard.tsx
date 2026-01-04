import type { ComponentInfo } from "../types";

interface ComponentCardProps {
  info: ComponentInfo;
  onSelect?: (id: number) => void; // <-- accept number
}

function ComponentCard({ info, onSelect }: ComponentCardProps) {
  const DemoComponent = info.component;

  return (
    <div className="component-card">
      <div className="card-header">
        <h3>{info.name}</h3>
        <span className="category-badge">{info.category}</span>
      </div>

      {info.description && (
        <p className="card-description">{info.description}</p>
      )}

      <div className="card-demo">
        {DemoComponent ? (
          <DemoComponent />
        ) : (
          <em className="muted">No preview available</em>
        )}
      </div>

      {onSelect && (
        <div className="card-actions">
          <button onClick={() => onSelect(info.id)}>View</button>
        </div>
      )}
    </div>
  );
}

export default ComponentCard;
