import React, { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Avatar, Tab, Tabs, Button, Tooltip, Menu, MenuItem, Fade, IconButton } from "@mui/material";
import SPARTA_LOGO from "../../../assets/SPARTA.png";
import { deepOrange } from "@mui/material/colors";

// Custom 3-line hamburger menu icon (always shows 3 horizontal lines)
const HamburgerIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <line
      x1="3"
      y1="6"
      x2="21"
      y2="6"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="3"
      y1="12"
      x2="21"
      y2="12"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <line
      x1="3"
      y1="18"
      x2="21"
      y2="18"
      stroke="black"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

const Topbar = ({ selectedTab, onTabChange, onMenuClick, sidebarOpen }) => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [logoutHover, setLogoutHover] = useState(false);
  const open = Boolean(anchorEl);

  const tabRoutes = {
    HOME: "/home",
    NOTIFICATION: "/notification",
    PROFILE: "/profile",
  };

  const handleTabChange = (event, newValue) => {
    onTabChange(newValue);
    navigate(newValue);
  };

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // Clear any stored authentication data
    localStorage.clear();
    sessionStorage.clear();
    handleMenuClose();
    // Navigate to login page (you can change this route if needed)
    navigate("/login");
  };

  const userName = "John Doe";
  const userInitial = userName.charAt(0).toUpperCase();

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{
        backgroundColor: "#78C0E0",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        transition: "box-shadow 0.3s ease",
      }}
    >
      <Toolbar className="flex justify-between" sx={{ minHeight: "64px !important" }}>
        <div className="flex items-center space-x-3">
          <IconButton
            onClick={onMenuClick}
            sx={{
              color: "black !important",
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                transform: "scale(1.1)",
              },
            }}
            aria-label="toggle sidebar"
          >
            <HamburgerIcon />
          </IconButton>
          <div className="animate-fadeIn hover-lift cursor-pointer">
            <img 
              src={SPARTA_LOGO} 
              alt="SPARTA Logo" 
              className="h-8 w-auto transition-transform duration-300 hover:scale-105" 
            />
          </div>
        </div>

        <div className="flex items-center space-x-20">
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            textColor="inherit"
            indicatorColor="secondary"
            sx={{
              "& .MuiTab-root": {
                fontWeight: "bold",
                fontSize: "17px",
                color: "black",
                minWidth: "120px",
                margin: "0 12px",
                transition: "all 0.3s ease",
                borderRadius: "8px 8px 0 0",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  transform: "translateY(-2px)",
                },
              },
              "& .Mui-selected": {
                color: "white",
                backgroundColor: "rgba(57, 67, 183, 0.2)",
              },
              "& .MuiTabs-indicator": {
                backgroundColor: "#3943B7",
                height: "3px",
                borderRadius: "2px",
                transition: "all 0.3s ease",
              },
            }}
          >
            {Object.entries(tabRoutes).map(([key, path]) => (
              <Tab 
                key={key}  
                value={path} 
                label={key}
                className="animate-slideIn"
                style={{ animationDelay: `${Object.keys(tabRoutes).indexOf(key) * 0.1}s` }}
              />
            ))}
          </Tabs>

          <div className="flex items-center space-x-4">
            <Tooltip title={userName} arrow>
              <Avatar 
                sx={{ 
                  bgcolor: deepOrange[500],
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "scale(1.1)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  }
                }}
                onClick={handleAvatarClick}
                className="hover-lift"
              >
                {userInitial}
              </Avatar>
            </Tooltip>
            
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              TransitionComponent={Fade}
              PaperProps={{
                sx: {
                  borderRadius: "12px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                  mt: 1,
                  minWidth: 180,
                }
              }}
            >
              <MenuItem onClick={handleMenuClose} sx={{ "&:hover": { backgroundColor: "rgba(57, 67, 183, 0.1)" } }}>
                Profile Settings
              </MenuItem>
              <MenuItem onClick={handleLogout} sx={{ "&:hover": { backgroundColor: "rgba(252, 0, 0, 0.1)" } }}>
                Logout
              </MenuItem>
            </Menu>

            <Button
              variant="contained"
              onMouseEnter={() => setLogoutHover(true)}
              onMouseLeave={() => setLogoutHover(false)}
              onClick={handleLogout}
              sx={{
                height: "35px",
                width: "100px",
                backgroundColor: logoutHover ? "#FC0000" : "white",
                color: logoutHover ? "white" : "#FC0000",
                fontWeight: "semibold",
                fontSize: "16px",
                borderRadius: "8px",
                textTransform: "none",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: logoutHover 
                  ? "0 4px 12px rgba(252, 0, 0, 0.3)" 
                  : "0 2px 4px rgba(0,0,0,0.1)",
                "&:hover": {
                  backgroundColor: "#FC0000",
                  color: "white",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 16px rgba(252, 0, 0, 0.4)",
                },
                "&:active": {
                  transform: "translateY(0)",
                },
              }}
            >
              Logout
            </Button>
          </div>
        </div>
      </Toolbar>
    </AppBar>
  );
};

Topbar.propTypes = {
  selectedTab: PropTypes.string,
  onTabChange: PropTypes.func.isRequired,
  onMenuClick: PropTypes.func,
  sidebarOpen: PropTypes.bool,
};

export default Topbar;
