import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Toolbar,
  IconButton,
  Divider,
  Box
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import ReceiptIcon from "@mui/icons-material/Receipt";
import InsightsIcon from "@mui/icons-material/Insights";
import CloseIcon from "@mui/icons-material/Close";

import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar({ open, toggleSidebar, variant, width }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menu = [
    {
      label: "Dashboard",
      path: "/",
      icon: <DashboardIcon />
    },
    {
      label: "Transactions",
      path: "/transactions",
      icon: <ReceiptIcon />
    },
    {
      label: "Insights",
      path: "/insights",
      icon: <InsightsIcon />
    }
  ];

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={toggleSidebar}
      sx={{
        width: width,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: width,
          boxSizing: "border-box",
          position: "fixed"
        }
      }}
    >
      {/* Header */}
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          px: 2
        }}
      >
        {variant === "temporary" && (
          <IconButton
            onClick={toggleSidebar}
            sx={{
              background: (theme) =>
                theme.palette.mode === "dark"
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.05)",
              backdropFilter: "blur(6px)",
              borderRadius: "12px",
              p: 1,
              transition: "all 0.3s ease",
              boxShadow: "0 2px 8px rgba(0,0,0,0.15)",

              "&:hover": {
                transform: "rotate(90deg) scale(1.1)",
                background: (theme) =>
                  theme.palette.mode === "dark"
                    ? "rgba(255,255,255,0.15)"
                    : "rgba(0,0,0,0.1)"
              }
            }}
          >
            <CloseIcon sx={{ fontSize: 22 }} />
          </IconButton>
        )}
      </Toolbar>

      {/* Menu */}
      <List>
        {menu.map((item, i) => {
          const isActive = location.pathname === item.path;

          return (
            <Box key={i}>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);

                  if (variant === "temporary") {
                    toggleSidebar();
                  }
                }}
                sx={{
                  mx: 1,
                  my: 0.5,
                  borderRadius: 2,
                  bgcolor: isActive ? "primary.main" : "transparent",
                  color: isActive ? "#fff" : "inherit",
                  "&:hover": {
                    bgcolor: isActive ? "primary.dark" : "action.hover"
                  }
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? "#fff" : "inherit",
                    minWidth: 36
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText primary={item.label} />
              </ListItemButton>

              {/*Bottom line after each menu item */}
              <Divider sx={{ mx: 2 }} />
            </Box>
          );
        })}
      </List>
    </Drawer>
  );
}