

// import React, { useMemo, useState } from 'react';
// import DashboardTabbar from '../Pages/DashboardTabbar';
// import Sidebar from './Super_ad_Sidebar';
// import "../assets/style/dashboard.css";

// import AddTabModal from '../Pages/TabbarModal';
// import componentRegistry from '../Pages/RegistarComponent';
// import { CheckCircle2, Layers, LayoutDashboard, ListPlus } from 'lucide-react';

// const CustomListView = ({ label }) => (
//   <div className="admin-view-container" style={{ background: 'rgba(99, 102, 241, 0.05)', borderColor: '#e0e7ff' }}>
//     <div className="view-header" style={{ color: '#6366f1' }}>
//       <ListPlus size={24} />
//       <h3>{label}</h3>
//     </div>
//     <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
//       {[1, 2, 3].map(i => (
//         <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'white', borderRadius: '12px', border: '1px solid #e0e7ff' }}>
//           <CheckCircle2 size={18} style={{ color: '#818cf8' }} />
//           <div style={{ height: '12px', width: '50%', background: '#f1f5f9', borderRadius: '4px' }}></div>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// const Dashboard = () => {
//   const [tabs, setTabs] = useState([
//     { id: 1, label: "Analytics", componentKey: "analytics" },
//     { id: 2, label: "User Management", componentKey: "users" },
//     { id: 3, label: "Settings", componentKey: "settings" },
//   ]);

//   const [registry, setRegistry] = useState(componentRegistry);
//   const [activeTabId, setActiveTabId] = useState(1);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [newListName, setNewListName] = useState("");

//   // 🔹 Add predefined tab
//   const handleAddTab = (key) => {
//     const exists = tabs.find(t => t.componentKey === key);
//     if (exists) {
//       setActiveTabId(exists.id);
//       setIsModalOpen(false);
//       return;
//     }

//     const nextId = Math.max(...tabs.map(t => t.id)) + 1;
//     setTabs([...tabs, { id: nextId, label: registry[key].label, componentKey: key }]);
//     setActiveTabId(nextId);
//     setIsModalOpen(false);
//   };

//   // 🔹 Create custom list tab
//   const handleCreateCustomList = (e) => {
//     e.preventDefault();
//     if (!newListName.trim()) return;

//     const key = `custom_${Date.now()}`;
//     setRegistry(prev => ({
//       ...prev,
//       [key]: { label: newListName, component: CustomListView, icon: LayoutDashboard }
//     }));

//     const nextId = Math.max(...tabs.map(t => t.id)) + 1;
//     setTabs([...tabs, { id: nextId, label: newListName, componentKey: key }]);
//     setActiveTabId(nextId);
//     setNewListName("");
//     setIsModalOpen(false);
//   };

//   // 🔹 Remove tab
//   const handleRemoveTab = (e, id) => {
//     e.stopPropagation();
//     if (tabs.length === 1) return;
//     const updated = tabs.filter(t => t.id !== id);
//     setTabs(updated);
//     if (activeTabId === id) setActiveTabId(updated[0].id);
//   };

//   return (
//     <div className='dashboard'>
//       <div className='dashboard_both_sidebar'>
//         <Sidebar />

//         {/* Main Content */}
//         <div className='dashboard_content'>
//           <div className="dashboard-root">
//             {/* HEADER */}
//             <header className="top-navbar">
//               <div className="brand-container">
//                 <Layers size={26} /> SuperAdmin<span style={{ color: "#665dd1" }}>X</span>
//               </div>
//             </header>

//             <main className="dashboard-main">
//               {/* Tabbar */}
//               <DashboardTabbar
//                 tabs={tabs}
//                 registry={registry}
//                 activeTabId={activeTabId}
//                 setActiveTabId={setActiveTabId}
//                 removeTab={handleRemoveTab}
//                 openModal={() => setIsModalOpen(true)}
//               />

//               {/* Dashboard slots - each tab component in a different place */}
//               <div className="dashboard-layout">
//                 {tabs.map((tab, index) => {
//                   const Component = registry[tab.componentKey]?.component || (() => null);
//                   return (
//                     <div key={tab.id} className={`slot slot${index + 1}`}>
//                       <h4 style={{ marginBottom: '8px' }}>{tab.label}</h4>
//                       <Component label={tab.label} />
//                     </div>
//                   );
//                 })}
//               </div>
//             </main>

//             {/* Add Tab Modal */}
//             {isModalOpen && (
//               <AddTabModal
//                 registry={registry}
//                 tabs={tabs}
//                 newListName={newListName}
//                 setNewListName={setNewListName}
//                 onAddTab={handleAddTab}
//                 onCreateCustomList={handleCreateCustomList}
//                 onClose={() => setIsModalOpen(false)}
//               />
//             )}
//           </div>

//           <div className="right_tabbar">right_tabbar</div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useState } from "react";
import Sidebar from "./Super_ad_Sidebar";
import DashboardTabbar from "../Pages/DashboardTabbar";
import AddTabModal from "../Pages/TabbarModal";
import componentRegistry from "../Pages/RegistarComponent";
import { Layers, LayoutDashboard, ListPlus, CheckCircle2 } from "lucide-react";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

const CustomListView = ({ label }) => (
  <div
    className="admin-view-container"
    style={{ background: "rgba(99, 102, 241, 0.05)", borderColor: "#e0e7ff" }}
  >
    <div className="view-header" style={{ color: "#6366f1" }}>
      <ListPlus size={24} />
      <h3>{label}</h3>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "12px",
            background: "white",
            borderRadius: "12px",
            border: "1px solid #e0e7ff",
          }}
        >
          <CheckCircle2 size={18} style={{ color: "#818cf8" }} />
          <div
            style={{
              height: "12px",
              width: "50%",
              background: "#f1f5f9",
              borderRadius: "4px",
            }}
          ></div>
        </div>
      ))}
    </div>
  </div>
);

// 🔹 Sortable item wrapper
const SortableItem = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: "grab",
    minWidth: "300px",
    flex: 1,
  };
  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
};

const Dashboard = () => {
  const [tabs, setTabs] = useState([
    { id: 1, label: "Analytics", componentKey: "analytics" },
    { id: 2, label: "User Management", componentKey: "users" },
    { id: 3, label: "Settings", componentKey: "settings" },
  ]);

  const [registry, setRegistry] = useState(componentRegistry);
  const [activeTabId, setActiveTabId] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newListName, setNewListName] = useState("");
  const [draggedTab, setDraggedTab] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const handleAddTab = (key) => {
    const exists = tabs.find((t) => t.componentKey === key);
    if (exists) {
      setActiveTabId(exists.id);
      setIsModalOpen(false);
      return;
    }
    const nextId = Math.max(...tabs.map((t) => t.id)) + 1;
    setTabs([...tabs, { id: nextId, label: registry[key].label, componentKey: key }]);
    setActiveTabId(nextId);
    setIsModalOpen(false);
  };

  const handleCreateCustomList = (e) => {
    e.preventDefault();
    if (!newListName.trim()) return;

    const key = `custom_${Date.now()}`;
    setRegistry((prev) => ({
      ...prev,
      [key]: { label: newListName, component: CustomListView, icon: LayoutDashboard },
    }));

    const nextId = Math.max(...tabs.map((t) => t.id)) + 1;
    setTabs([...tabs, { id: nextId, label: newListName, componentKey: key }]);
    setActiveTabId(nextId);
    setNewListName("");
    setIsModalOpen(false);
  };

  const handleRemoveTab = (e, id) => {
    e.stopPropagation();
    if (tabs.length === 1) return;
    const updated = tabs.filter((t) => t.id !== id);
    setTabs(updated);
    if (activeTabId === id) setActiveTabId(updated[0].id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = tabs.findIndex((t) => t.id === active.id);
      const newIndex = tabs.findIndex((t) => t.id === over.id);
      setTabs(arrayMove(tabs, oldIndex, newIndex));
    }
    setDraggedTab(null);
  };

  return (
    <div className="dashboard">
      <div className="dashboard_both_sidebar">
        <Sidebar />

        <div className="dashboard_content">
          <div className="dashboard-root">
            <header className="top-navbar">
              <div className="brand-container">
                <Layers size={26} /> SuperAdmin<span style={{ color: "#665dd1" }}>X</span>
              </div>
            </header>

            <main className="dashboard-main">
              {/* Tabbar */}
              <DashboardTabbar
                tabs={tabs}
                registry={registry}
                activeTabId={activeTabId}
                setActiveTabId={setActiveTabId}
                removeTab={handleRemoveTab}
                openModal={() => setIsModalOpen(true)}
              />

              {/* Drag-and-drop dashboard */}
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragStart={(event) => setDraggedTab(event.active.id)}
                onDragEnd={handleDragEnd}
              >
                <SortableContext items={tabs.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                  <div className="dashboard-layout">
                    {tabs.map((tab) => {
                      const Component = registry[tab.componentKey]?.component || (() => null);
                      return (
                        <SortableItem key={tab.id} id={tab.id}>
                          <h4 style={{ marginBottom: "8px" }}>{tab.label}</h4>
                          <Component label={tab.label} />
                        </SortableItem>
                      );
                    })}
                  </div>
                </SortableContext>

                <DragOverlay>
                  {draggedTab ? (
                    <div className="slot" style={{ opacity: 0.8 }}>
                      {registry[tabs.find((t) => t.id === draggedTab).componentKey]?.component({
                        label: tabs.find((t) => t.id === draggedTab).label,
                      })}
                    </div>
                  ) : null}
                </DragOverlay>
              </DndContext>
            </main>

            {isModalOpen && (
              <AddTabModal
                registry={registry}
                tabs={tabs}
                newListName={newListName}
                setNewListName={setNewListName}
                onAddTab={handleAddTab}
                onCreateCustomList={handleCreateCustomList}
                onClose={() => setIsModalOpen(false)}
              />
            )}
          </div>

          <div className="right_tabbar">right_tabbar</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
