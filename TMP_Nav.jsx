import { AppBar, Toolbar, Typography, IconButton, Box, Button } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
    window.location.reload();
  };

  return (
    <AppBar
      position="static"
      color="default"
      sx={{
        background: darkMode
          ? "linear-gradient(90deg, #0a2a6b 0%, #0d47a1 50%, #1565c0 100%)"
          : "linear-gradient(90deg, #0d47a1 0%, #1976d2 50%, #42a5f5 100%)",
        color: "#fff",
        boxShadow: "0px 1px 5px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: 3 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", textDecoration: 'none' }}
          component={RouterLink}
          to="/"
          color="inherit"
        >
          الدوار
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Button component={RouterLink} to="/categories" color="inherit">التصنيفات</Button>
          {!token ? (
            <>
              <Button component={RouterLink} to="/login" color="inherit">تسجيل الدخول</Button>
              <Button component={RouterLink} to="/register" color="inherit">إنشاء حساب</Button>
            </>
          ) : (
            <>
              <Button component={RouterLink} to="/my-products" color="inherit">إعلاناتي</Button>
              <Button component={RouterLink} to="/profile" color="inherit">ملفي</Button>
              <Button onClick={handleLogout} color="inherit">تسجيل الخروج</Button>
            </>
          )}
          <IconButton onClick={toggleDarkMode} color="inherit" sx={{ ml: 1 }}>
            {darkMode ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

