import React, { useState, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Fade, useMediaQuery, useTheme } from "@mui/material";
import Topbar from "./layoutcomponent/Topbar";
import Sidebar from "./layoutcomponent/Sidebar";

const Layout = () => {
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [selectedTab, setSelectedTab] = useState("/home");
  const [selectedSidebarPath, setSelectedSidebarPath] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Close sidebar on mobile by default
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };

    handleResize(); // Set initial state
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleTabChange = (newTab) => {
    setSelectedTab(newTab);
    setSelectedSidebarPath(null);
  };

  const handleSidebarClick = (path) => {
    setSelectedSidebarPath(path);
    setSelectedTab(null);
    // Close sidebar on mobile after selection
    if (window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Calculate margin based on sidebar state and screen size
  // Sidebar width is 240px, only apply margin on desktop when sidebar is open
  // On mobile, sidebar is temporary (overlay), so no margin needed
  const sidebarWidth = 240;
  const contentMarginLeft = !isMobile && sidebarOpen ? sidebarWidth : 0;

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gradient-to-br from-gray-50 to-white">
      {/* Top Navigation Bar - Always full width, never shifts */}
      <div className="fixed top-0 left-0 right-0 z-20">
        <Topbar 
          selectedTab={selectedTab} 
          onTabChange={handleTabChange}
          onMenuClick={toggleSidebar}
          sidebarOpen={sidebarOpen}
        />
      </div>

      {/* Main Layout */}
      <div className="flex flex-grow min-h-0" style={{ marginTop: "64px" }}>
        {/* Sidebar */}
        <Sidebar 
          selectedPath={selectedSidebarPath} 
          onItemClick={handleSidebarClick}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <div 
          className="flex-grow overflow-y-auto transition-all duration-300 ease-in-out min-h-0"
          style={{
            marginLeft: `${contentMarginLeft}px`,
            width: isMobile ? "100%" : `calc(100% - ${contentMarginLeft}px)`,
            height: "calc(100vh - 64px)",
          }}
        >
          <Fade in={true} timeout={300} key={location.pathname}>
            <div 
              className="animate-fadeIn"
              style={{
                paddingTop: "24px",
                paddingRight: "24px",
                paddingBottom: "24px",
                paddingLeft: "0px",
                margin: "0",
              }}
            >
              <Outlet /> {/* Dynamic content from routes */}
            </div>
          </Fade>
        </div>
      </div>
    </div>
  );
};

export default Layout;
