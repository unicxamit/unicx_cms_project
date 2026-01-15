import { Globe } from "lucide-react";
import "../../assets/style/dashboard.css";
const NetworkView = () => (
  <div className="admin-view-container" style={{ background: 'rgba(6, 182, 212, 0.05)', borderColor: '#cffafe' }}>
    <div className="view-header" style={{ color: '#06b6d4' }}>
      <Globe size={24} />
      <h3>Network Infrastructure</h3>
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0e7490' }}>
      <div style={{ width: '8px', height: '8px', background: '#06b6d4', borderRadius: '50%' }}></div>
      <span>All nodes operational across 4 regions.</span>
    </div>
  </div>
);

export default NetworkView;