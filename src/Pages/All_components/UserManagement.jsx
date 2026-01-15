import { Users } from "lucide-react";
import "../../assets/style/dashboard.css";
const UserManagement = () => (
  <div className="admin-view-container" style={{ background: 'rgba(16, 185, 129, 0.05)', borderColor: '#dcfce7' }}>
    <div className="view-header" style={{ color: '#10b981' }}>
      <Users size={24} />
      <h3>User Directory</h3>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{ height: '40px', background: 'white', borderRadius: '8px', border: '1px solid #dcfce7' }}></div>
      ))}
    </div>
  </div>
);
export default UserManagement;