"use client";
import { useState } from "react";
import { AppBar, Toolbar, Typography, Button, Box, Container, IconButton, Stack } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";

const navLinks = [
  { label: "Services", href: "#services", num: "01" },
  { label: "About", href: "#about", num: "02" },
  { label: "Portfolio", href: "#portfolio", num: "03" },
  { label: "Contact", href: "#contact", num: "04" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar position="fixed" elevation={0} sx={{ background: "rgba(5,5,20,0.9)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.05)", zIndex: 1300 }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between", minHeight: { xs: "60px", md: "64px" } }}>

            {/* Logo */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CodeIcon sx={{ color: "#6C63FF", fontSize: { xs: 18, md: 22 } }} />
              <Typography sx={{ fontWeight: 700, color: "#fff", letterSpacing: 1, fontSize: { xs: "0.88rem", md: "1rem" } }}>
                Dev<span style={{ color: "#6C63FF" }}>Mind</span>
                <span style={{ color: "rgba(255,255,255,0.35)", fontWeight: 400, fontSize: "0.58rem", letterSpacing: 2, marginLeft: 6 }}>SOFTWARE SOLUTIONS</span>
              </Typography>
            </Box>

            {/* Desktop Nav */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
              {navLinks.map(({ label, href }) => (
                <Button key={label} href={href} sx={{ color: "rgba(255,255,255,0.7)", "&:hover": { color: "#6C63FF" }, textTransform: "none", fontWeight: 500, fontSize: "0.85rem" }}>
                  {label}
                </Button>
              ))}
              <Button variant="contained" href="#contact"
                sx={{ ml: 1, background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: "50px", textTransform: "none", fontWeight: 600, px: 2.5, fontSize: "0.85rem" }}>
                Get Started
              </Button>
            </Box>

            {/* Hamburger — mobile only */}
            <IconButton disableRipple onClick={() => setOpen(!open)}
              sx={{ display: { xs: "flex", md: "none" }, flexDirection: "column", gap: "5px", p: 1, zIndex: 1400 }}>
              <Box sx={{
                width: 22, height: 2, borderRadius: 2, background: open ? "#6C63FF" : "#fff",
                transition: "all 0.3s", transform: open ? "rotate(45deg) translate(5px, 5px)" : "none"
              }} />
              <Box sx={{
                width: 16, height: 2, borderRadius: 2, background: open ? "#6C63FF" : "#fff",
                transition: "all 0.3s", opacity: open ? 0 : 1, transform: open ? "translateX(10px)" : "none"
              }} />
              <Box sx={{
                width: 22, height: 2, borderRadius: 2, background: open ? "#6C63FF" : "#fff",
                transition: "all 0.3s", transform: open ? "rotate(-45deg) translate(5px, -5px)" : "none"
              }} />
            </IconButton>

          </Toolbar>
        </Container>
      </AppBar>

      {/* Full screen overlay menu */}
      <Box sx={{
        position: "fixed", inset: 0, zIndex: 1200,
        background: "linear-gradient(135deg, #05051a 0%, #0d0d2b 60%, #0a1628 100%)",
        display: { xs: "flex", md: "none" },
        flexDirection: "column", justifyContent: "center", alignItems: "center",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "all" : "none",
        transition: "opacity 0.4s ease",
      }}>
        {/* Glow blobs */}
        <Box sx={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.12) 0%, transparent 70%)", top: -60, left: -60, pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", width: 250, height: 250, borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,207,0.08) 0%, transparent 70%)", bottom: -40, right: -40, pointerEvents: "none" }} />

        <Stack spacing={1} alignItems="flex-start" sx={{ width: "100%", px: 5 }}>
          {navLinks.map(({ label, href, num }, i) => (
            <Box key={label} component="a" href={href} onClick={() => setOpen(false)}
              sx={{
                display: "flex", alignItems: "center", gap: 2, textDecoration: "none",
                py: 1.5, width: "100%", borderBottom: "1px solid rgba(255,255,255,0.05)",
                opacity: open ? 1 : 0,
                transform: open ? "translateY(0)" : "translateY(20px)",
                transition: `all 0.4s ease ${i * 0.08}s`,
                "&:hover .nav-num": { color: "#6C63FF" },
                "&:hover .nav-label": { color: "#fff", letterSpacing: 3 },
              }}>
              <Typography className="nav-num" sx={{ color: "rgba(108,99,255,0.5)", fontSize: "0.65rem", fontWeight: 700, minWidth: 24, transition: "color 0.2s" }}>
                {num}
              </Typography>
              <Typography className="nav-label" sx={{ color: "rgba(255,255,255,0.6)", fontSize: "1.6rem", fontWeight: 800, letterSpacing: 1, transition: "all 0.3s", textTransform: "uppercase" }}>
                {label}
              </Typography>
            </Box>
          ))}
        </Stack>

        {/* Bottom CTA */}
        <Box sx={{ position: "absolute", bottom: 40, width: "100%", px: 5 }}>
          <Button fullWidth variant="contained" href="#contact" onClick={() => setOpen(false)}
            sx={{
              background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: "12px",
              py: 1.5, fontWeight: 700, textTransform: "none", fontSize: "0.95rem",
              boxShadow: "0 8px 30px rgba(108,99,255,0.35)",
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.4s ease 0.35s",
            }}>
            Get Started
          </Button>
          <Typography sx={{ color: "rgba(255,255,255,0.2)", fontSize: "0.65rem", textAlign: "center", mt: 2 }}>
            © {new Date().getFullYear()} DevMind Software Solutions
          </Typography>
        </Box>
      </Box>
    </>
  );
}
