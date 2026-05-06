"use client";
import { Box, Container, Typography } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";

export default function Footer() {
  return (
    <Box sx={{ py: 4, background: "#05051a", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <Container maxWidth="lg">
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CodeIcon sx={{ color: "#6C63FF" }} />
            <Typography sx={{ fontWeight: 700, color: "#fff" }}>
              Dev<span style={{ color: "#6C63FF" }}>Mind</span>
              <span style={{ color: "rgba(255,255,255,0.35)", fontWeight: 400, fontSize: "0.65rem", letterSpacing: 2, marginLeft: 6 }}>SOFTWARE SOLUTIONS</span>
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)" }}>
            © {new Date().getFullYear()} DevMind. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
