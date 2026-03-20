import React, { useState } from "react";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Tooltip, useMediaQuery, useTheme } from "@mui/material";
import {
  Profile2User,
  ArchiveBook,
  // DirectInbox,
  // Share,
  Setting2,
  Like1,
  NoteText,
  InfoCircle,
} from "iconsax-react";

const drawerElements: [string, React.ElementType, string][] = [
  ["Friends", Profile2User, "/friend"],
  ["History", ArchiveBook, "/history"],
  // ["Inbox", DirectInbox, "/inbox"],
  // ["Shared", Share, "/shared"],
  ["Liked", Like1, "/liked"],
  ["Settings", Setting2, "/setting"],
  ["Feedback", NoteText, "/feedback"],
  ["About Us", InfoCircle, "/aboutus"],
];

interface SidebarProps {
  selectedPath: string;  // Use selectedPath instead of index
  onItemClick: (path: string) => void;  // Pass path instead of index
  open: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ selectedPath, onItemClick, open, onClose }) => {
  const navigate = useNavigate();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Use temporary drawer on mobile, persistent on desktop
  const drawerVariant = isMobile ? "temporary" : "persistent";

  return (
    <>
      <Drawer
        variant={drawerVariant}
        open={open}
        onClose={onClose}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile
        }}
        sx={{
          width: 240,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: 240,
            boxSizing: "border-box",
            backgroundColor: "white",
            top: isMobile ? "0" : "64px",
            left: "0",
            height: isMobile ? "100vh" : "calc(100vh - 64px)",
            borderRight: "2px solid #E5E7EB",
            boxShadow: isMobile 
              ? "4px 0 16px rgba(0,0,0,0.15)" 
              : "2px 0 8px rgba(0,0,0,0.05)",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            transform: open ? "translateX(0)" : "translateX(-100%)",
            margin: 0,
            padding: 0,
            ...(isMobile && {
              position: "fixed",
              zIndex: 1300,
            }),
            ...(!isMobile && {
              position: "fixed",
              zIndex: 10,
              transform: open ? "translateX(0)" : "translateX(-240px)",
            }),
          },
        }}
      >
      <List className="h-full py-2">
        {drawerElements.map(([text, Icon, path], index) => {
          const isSelected = selectedPath === path;
          const isHovered = hoveredItem === path;
          
          return (
            <ListItem 
              key={path} 
              disablePadding 
              className="px-2 mb-1"
              sx={{
                animation: `slideIn 0.3s ease-out ${index * 0.05}s both`,
              }}
            >
              <Tooltip title={text} placement="right" arrow>
                <ListItemButton
                  onClick={() => {
                    onItemClick(path);
                    navigate(path);
                  }}
                  onMouseEnter={() => setHoveredItem(path)}
                  onMouseLeave={() => setHoveredItem(null)}
                  sx={{
                    borderRadius: "12px",
                    margin: "0 8px",
                    minHeight: "48px",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    backgroundColor: isSelected 
                      ? "#3943B7" 
                      : isHovered 
                        ? "#E5E7EB" 
                        : "transparent",
                    color: isSelected ? "white" : "#495057",
                    border: isSelected 
                      ? "2px solid #3943B7" 
                      : "2px solid transparent",
                    transform: isHovered && !isSelected ? "translateX(4px)" : "translateX(0)",
                    boxShadow: isSelected 
                      ? "0 4px 12px rgba(57, 67, 183, 0.3)" 
                      : isHovered 
                        ? "0 2px 8px rgba(0,0,0,0.1)" 
                        : "none",
                    "&:hover": {
                      backgroundColor: isSelected ? "#3943B7" : "#E5E7EB",
                      transform: "translateX(4px)",
                    },
                    "&:active": {
                      transform: "translateX(2px) scale(0.98)",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: "40px",
                      transition: "transform 0.3s ease",
                      transform: isHovered && !isSelected ? "scale(1.1)" : "scale(1)",
                    }}
                  >
                    <Icon 
                      size={24} 
                      color={isSelected ? "white" : "#495057"}
                      variant={isSelected ? "Bold" : "Outline"}
                    />
                  </ListItemIcon>
                  <ListItemText 
                    primary={
                      <p 
                        className="font-extrabold font-display"
                        style={{
                          transition: "all 0.3s ease",
                          transform: isHovered && !isSelected ? "translateX(2px)" : "translateX(0)",
                        }}
                      >
                        {text}
                      </p>
                    } 
                  />
                </ListItemButton>
              </Tooltip>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
      
      {/* Backdrop overlay for mobile */}
      {isMobile && open && (
        <div
          onClick={onClose}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 1299,
            animation: "fadeIn 0.3s ease-out",
          }}
        />
      )}
    </>
  );
};

Sidebar.propTypes = {
  selectedPath: PropTypes.string.isRequired,  // Updated to string
  onItemClick: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default Sidebar;
