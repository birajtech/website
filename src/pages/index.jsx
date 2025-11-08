import Layout from "./Layout.jsx";

import Home from "./Home";

import Solutions from "./Solutions";

import About from "./About";

import Contact from "./Contact";

import Products from "./Products";

import Settings from "./Settings";

import SolutionChatbot from "./SolutionChatbot";

import SolutionTaskManagement from "./SolutionTaskManagement";

import SolutionRecommendation from "./SolutionRecommendation";

import SolutionInventory from "./SolutionInventory";

import SolutionAIAgents from "./SolutionAIAgents";

import SolutionAnalytics from "./SolutionAnalytics";

import SolutionCybersecurity from "./SolutionCybersecurity";

import ProductJobSearch from "./ProductJobSearch";

import ProductSmartTask from "./ProductSmartTask";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    Solutions: Solutions,
    
    About: About,
    
    Contact: Contact,
    
    Products: Products,
    
    Settings: Settings,
    
    SolutionChatbot: SolutionChatbot,
    
    SolutionTaskManagement: SolutionTaskManagement,
    
    SolutionRecommendation: SolutionRecommendation,
    
    SolutionInventory: SolutionInventory,
    
    SolutionAIAgents: SolutionAIAgents,
    
    SolutionAnalytics: SolutionAnalytics,
    
    SolutionCybersecurity: SolutionCybersecurity,
    
    ProductJobSearch: ProductJobSearch,
    
    ProductSmartTask: ProductSmartTask,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/Solutions" element={<Solutions />} />
                
                <Route path="/About" element={<About />} />
                
                <Route path="/Contact" element={<Contact />} />
                
                <Route path="/Products" element={<Products />} />
                
                <Route path="/Settings" element={<Settings />} />
                
                <Route path="/SolutionChatbot" element={<SolutionChatbot />} />
                
                <Route path="/SolutionTaskManagement" element={<SolutionTaskManagement />} />
                
                <Route path="/SolutionRecommendation" element={<SolutionRecommendation />} />
                
                <Route path="/SolutionInventory" element={<SolutionInventory />} />
                
                <Route path="/SolutionAIAgents" element={<SolutionAIAgents />} />
                
                <Route path="/SolutionAnalytics" element={<SolutionAnalytics />} />
                
                <Route path="/SolutionCybersecurity" element={<SolutionCybersecurity />} />
                
                <Route path="/ProductJobSearch" element={<ProductJobSearch />} />
                
                <Route path="/ProductSmartTask" element={<ProductSmartTask />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}