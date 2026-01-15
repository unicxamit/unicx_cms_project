import {Route,Routes} from "react-router-dom"
import './App.css';
// import Sidebar from "./component/Super_ad_Sidebar";
import Dashboard from "./component/Dashboard";
import { useTranslation } from "react-i18next";
import Sidebar from "./component/Super_ad_Sidebar";
import AdminDashboard from "./unicx_cms_dashboard/AdminDashboard";
import Category from "./Admin_Dashboard_pages/services/category";
import Sub_category from "./Admin_Dashboard_pages/services/sub_category";
import SubSubCategory from "./Admin_Dashboard_pages/services/sub_sub_category";
import Blogs from "./Admin_Dashboard_pages/services/blogs.jsx";
import CaseStudy from "./Admin_Dashboard_pages/services/caseStudy";
import Faq from "./Admin_Dashboard_pages/services/faq";
import ServicesDetailsPage from "./Admin_Dashboard_pages/services/servicesDetailsPage.jsx";
import OrderService from "./Admin_Dashboard_pages/services/serviceorder.jsx";

function App() {
    const { t, i18n } = useTranslation();
    
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };
  return (
    <div className="App">
    <Routes>
         {/* Parent Layout */}
        <Route path="/admin" element={<AdminDashboard />}>

          {/* Right-side content pages */}
          <Route path="services/blocks" element={<Blogs/>} />
          <Route path="services/case-study" element={<CaseStudy/>} />
          <Route path="services/faq" element={<Faq />} />
          <Route path="services/services_details/:id" element={<ServicesDetailsPage/>}/>

          {/* Dropdown items */}
          <Route path="services/category" element={<Category />} />
          <Route path="services/sub-category" element={<Sub_category/>} />
          <Route path="services/sub-sub-services" element={<SubSubCategory />} />
          <Route path="services/order" element={<OrderService/>}/>

        </Route>

    </Routes>
{/*    
   <p>{t(`Welcome to React`)}</p>

        <div style={{ marginBottom: 20 }}>
        <strong>{t("language")}:</strong>
        <button onClick={() => changeLanguage("en")} style={{ marginLeft: 10 }}>
          English
        </button>
        <button onClick={() => changeLanguage("hi")} style={{ marginLeft: 10 }}>
          हिन्दी
        </button> */}
      {/* </div> */}
      {/* <AdminDashboard/> */}
    </div>
  );
}

export default App;
