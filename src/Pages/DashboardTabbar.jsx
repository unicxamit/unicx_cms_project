import React from 'react'
import "../assets/style/dashboard.css";

import { FaLanguage } from "react-icons/fa";
import { FaRegUserCircle } from "react-icons/fa";
import { Plus, X, LayoutDashboard } from "lucide-react";
import { GrLanguage } from "react-icons/gr";
import useTheme from '../Hooks/useThem';
import { RiNotificationSnoozeLine } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";
const DashboardTabbar = ({   tabs,
  registry,
  activeTabId,
  setActiveTabId,
  removeTab,
  openModal }) => {
      const { theme, toggleTheme } = useTheme();
  return (
    <div className='tabbar'>
        <div className='tab_bar_manu'>
      <div className='left_tabbar'>
        <div>legal</div>
        <div>digital</div>
        <div></div>
      </div>
      <div className='middle_tabbar'>
        <input type='text' placeholder='Search items'/>
      </div>
      <div className='right_tabbar'>
        <div className='right_tabbar_icons'>
            <div class="dropdown">
  <button class="btn btn-secondary dropdown-toggle" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
    <GrLanguage className='users_icons' size={25}/>
  </button>
  <ul class="dropdown-menu" aria-labelledby="dropdownMenuButton1">
    <li><a class="dropdown-item" href="#">en</a></li>
    <li><a class="dropdown-item" href="#">hi</a></li>
    <li><a class="dropdown-item" href="#">zn</a></li>
  </ul>
</div>
           <button
  onClick={toggleTheme}
  style={{
    padding: "8px 14px",
    borderRadius: "12px",
    border: "1px solid gray",
    cursor: "pointer"
  }}
>
  {theme === "dark" ? "☀️" : "🌙 "}
</button>

              <RiNotificationSnoozeLine className='users_icons' size={25}/>
               <IoSettingsOutline className='users_icons' size={25}/>
                {/* <FaLanguage className='users_icons' size={25}/> */}
        </div>
        <div className='super-admin-login'>
            <FaRegUserCircle className='users_icons' size={25}/>
            Super-Admin
        </div>
      </div>
    </div>
    {/* tabbar compoent rendaring */}
<div className="tabbar-container">
    <div className="tab-strip">
      {tabs.map(tab => {
        const Icon = registry[tab.componentKey]?.icon || LayoutDashboard;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTabId(tab.id)}
            className={`tab-button ${activeTabId === tab.id ? "active" : ""}`}
          >
            <Icon size={16} />
            {tab.label}
            <X
              size={14}
              className="tab-close-icon"
              onClick={(e) => removeTab(e, tab.id)}
            />
          </button>
        );
      })}
    </div>

    <button className="btn-add-tab" onClick={openModal}>
      <Plus size={18} />
    </button>
  </div>
    </div>
  )
}

export default DashboardTabbar;
