import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Switch,
  Select,
  MenuItem,
  Box,
  useMediaQuery,
  ListItemIcon,
  ListItemText
} from "@mui/material";

import { useTheme } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

import { useStore } from "../../store/useStore";

export default function Navbar({ toggleSidebar }) {
  const { role, setRole, darkMode, toggleDark } = useStore();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <AppBar position="sticky" elevation={1}>
      <Toolbar>

        {/* Mobile Menu */}
        {isMobile && (
          <IconButton color="inherit" onClick={toggleSidebar}>
            <MenuIcon />
          </IconButton>
        )}

        {/* Title */}
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontWeight: 600,
            fontSize: { xs: "0.7rem", md: "1.25rem" }
          }}
        >
          Finance Dashboard
        </Typography>

        {/* Controls */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

          {/* Dark Mode */}
          <Switch checked={darkMode} onChange={toggleDark} />

          {/* Role Selector with Icons */}
          <Select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            size="small"
            sx={{
              bgcolor: "background.paper",
              borderRadius: 1,
              minWidth: { xs: 110, md: 130 }
            }}
          >
            <MenuItem value="viewer">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <VisibilityIcon fontSize="small" />
                <Typography>Viewer</Typography>
              </Box>
            </MenuItem>

            <MenuItem value="admin">
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <AdminPanelSettingsIcon fontSize="small" />
                <Typography>Admin</Typography>
              </Box>
            </MenuItem>
          </Select>

        </Box>
      </Toolbar>
    </AppBar>
  );
}