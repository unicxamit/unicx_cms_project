import React, { useState } from "react";
import "../assets/style/sidebar.css";
import { RiAccountCircleLine } from "react-icons/ri";
import { MdChevronRight } from "react-icons/md";

const Sidebar = () => {
   const [contactMenu, setContactMenu] = useState(false);
   const [serviceMenu,setServiceMenu]=useState(false);
     const [Datapost, setDataPost] = useState(false);
   const [user, setUsers] = useState(false);
  return (
    <div className="sidebar_left">
      <div className="sidebar_logo">
        <img src="" alt="unicx_crm" />
      </div>

      <div className="sidebar_menu_list">
  
   
          <h1>Home</h1>
      
      
        <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
             
            />
            Seles/Prospects
          </p>
        <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
             
            />
            Leades
          </p>
          
          {/* userser */}
          <div
        className="contact_menu"
        onClick={() => setUsers(!user)}
      >
        <p>User</p>

        <MdChevronRight
          size={25}
          className={`arrow ${user ? "rotate" : ""}`}
        />
      </div>

      {/* Dropdown */}
      <div
        className={`contact_menu_list ${
          user ? "open" : ""
        }`}
      >
        <p>users</p>
        <p>roles</p>
      </div>
          {/* contactus */}
           <div
        className="contact_menu"
        onClick={() => setContactMenu(!contactMenu)}
      >
        <p>Contact</p>

        <MdChevronRight
          size={25}
          className={`arrow ${contactMenu ? "rotate" : ""}`}
        />
      </div>

      {/* Dropdown */}
      <div
        className={`contact_menu_list ${
          contactMenu ? "open" : ""
        }`}
      >
        <p>Persons</p>
        <p>Professionals</p>
      </div>
        
           <div
        className="contact_menu"
        onClick={() => setServiceMenu(!serviceMenu)}
      >
        <p>Services</p>

        <MdChevronRight
          size={25}
          className={`arrow ${serviceMenu ? "rotate" : ""}`}
        />
      </div>

      {/* Dropdown */}
      <div
        className={`contact_menu_list ${
          serviceMenu ? "open" : ""
        }`}
      >
        <p>Service_category</p>
        <p>Services</p>
        <p>Attributes</p>
        <p>AttributeByServiceId</p>
        <p>AttributeValue</p>
        <p>service_documents(attribute+attributevalue)</p>
        <p>Listofserviceswherepersons+companieslink</p>
      </div>
          <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
              // style={{ marginTop: "0.5rem" }}
            />
            Company
          </p>
          <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
              // style={{ marginTop: "0.5rem" }}
            />
            Chat
          </p>
          <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
             
            />
            Notification
          </p>
           <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
             
            />
            Drive
          </p>
          <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
             
            />
            Email
          </p>
          <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
             
            />
            Community
          </p>
          <p>
            {" "}
            <RiAccountCircleLine
              color="white"
              size={25}
             
            />
            Calander
          </p>

          <div
        className="contact_menu"
        onClick={() => setDataPost(!Datapost)}
      >
        <p>DataPost</p>

        <MdChevronRight
          size={25}
          className={`arrow ${Datapost ? "rotate" : ""}`}
        />
      </div>

      {/* Dropdown */}
      <div
        className={`contact_menu_list ${
          Datapost ? "open" : ""
        }`}
      >
        <p>Legal</p>
        <p>Digital</p>
<p>Roc</p>
<p>Finance</p>
<p>Certification</p><p>BusinessSetup</p>

      </div>
        </div>
      </div>
    
  );
};

export default Sidebar;
