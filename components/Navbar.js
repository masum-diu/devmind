"use client";
import { AppBar, Toolbar, Typography, Button, Box, Container } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <AppBar position="fixed" elevation={0} sx={{ background: "rgba(5,5,20,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CodeIcon sx={{ color: "#6C63FF" }} />
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff", letterSpacing: 1 }}>
              Dev<span style={{ color: "#6C63FF" }}>Mind</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 400, fontSize: "0.7rem", letterSpacing: 2, marginLeft: 6 }}>SOFTWARE SOLUTIONS</span>
            </Typography>
          </Box>
          <Box sx={{ display: "flex", gap: 1 }}>
            {navLinks.map(({ label, href }) => (
              <Button key={label} href={href} sx={{ color: "rgba(255,255,255,0.7)", "&:hover": { color: "#6C63FF" }, textTransform: "none", fontWeight: 500 }}>
                {label}
              </Button>
            ))}
            <Button variant="contained" sx={{ ml: 2, background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: "50px", textTransform: "none", fontWeight: 600, px: 3 }}>
              Get Started
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
