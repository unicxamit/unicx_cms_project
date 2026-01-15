// views/AnalyticsView.jsx
import { PieChart } from "lucide-react";
import "../../assets/style/dashboard.css";
const AnalyticsView = () => (
  <div className="admin-view-container">
    <div className="view-header">
      <PieChart size={24} />
      <h3>Analytics Overview</h3>
    </div>
  </div>
);

export default AnalyticsView;
