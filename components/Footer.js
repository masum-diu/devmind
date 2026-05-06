"use client";
import { Box, Container, Typography, Stack } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";

export default function Footer() {
  return (
    <Box sx={{ py: { xs: 3, md: 4 }, background: "#05051a", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems="center" gap={1.5}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <CodeIcon sx={{ color: "#6C63FF", fontSize: 18 }} />
            <Typography sx={{ fontWeight: 700, color: "#fff", fontSize: "0.9rem" }}>
              Dev<span style={{ color: "#6C63FF" }}>Mind</span>
              <span style={{ color: "rgba(255,255,255,0.35)", fontWeight: 400, fontSize: "0.6rem", letterSpacing: 2, marginLeft: 6 }}>SOFTWARE SOLUTIONS</span>
            </Typography>
          </Box>
          <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: "0.72rem", textAlign: { xs: "center", sm: "right" } }}>
            © {new Date().getFullYear()} DevMind Software Solutions. All rights reserved.
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
