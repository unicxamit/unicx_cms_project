import { Plus, X } from "lucide-react";
import "../assets/style/dashboard.css"
const AddTabModal = ({
  registry,
  tabs,
  newListName,
  setNewListName,
  onAddTab,
  onCreateCustomList,
  onClose
}) => (
  <div className="modal-overlay" onClick={onClose}>
    <div className="modal-content" onClick={e => e.stopPropagation()}>
      <div className="modal-header">
        <h3>Dashboard Components</h3>
        <X onClick={onClose} />
      </div>

      <form onSubmit={onCreateCustomList} className="custom-list-form">
        <input
          value={newListName}
          onChange={e => setNewListName(e.target.value)}
          placeholder="Create custom list..."
        />
        <button type="submit"><Plus /></button>
      </form>

      {Object.entries(registry).map(([key, config]) => {
        const isAdded = tabs.some(t => t.componentKey === key);
        const Icon = config.icon;

        return (
          <button
            key={key}
            disabled={isAdded}
            onClick={() => onAddTab(key)}
            className="modal-item"
          >
            <Icon size={16} />
            {config.label}
            {!isAdded && <Plus size={14} />}
          </button>
        );
      })}
    </div>
  </div>
);

export default AddTabModal;
