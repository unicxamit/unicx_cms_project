// registry/componentRegistry.js


import {
  PieChart,
  Users,
  Settings,
  ShieldCheck,
  Activity,
  FileText,
  Globe,
} from "lucide-react";
import AnalyticsView from "./All_components/AnalyticsView";
import UserManagement from "./All_components/UserManagement";
import NetworkView from "./All_components/NetwarkView";

const componentRegistry = {
  analytics: { label: "Analytics", component: AnalyticsView, icon: PieChart },
  users: { label: "User Management", component: UserManagement, icon: Users },
  settings: { label: "Settings", component: NetworkView, icon: Settings },
//   security: { label: "Security Audit", component: SecurityAudit, icon: ShieldCheck },
//   performance: { label: "Performance", component: PerformanceView, icon: Activity },
//   reports: { label: "Reports", component: ReportsView, icon: FileText },
//   network: { label: "Network", component: NetworkView, icon: Globe },
};

export default componentRegistry;
