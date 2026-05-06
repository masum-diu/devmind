"use client";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Hero() {
  return (
    <Box sx={{
      height: "100vh", display: "flex", alignItems: "center", overflow: "hidden",
      background: "linear-gradient(135deg, #05051a 0%, #0d0d2b 50%, #0a1628 100%)",
      position: "relative",
    }}>
      <Box sx={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)", top: -80, left: -80 }} />
      <Box sx={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,207,0.1) 0%, transparent 70%)", bottom: -40, right: -40 }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Stack spacing={3} alignItems="center" textAlign="center">
          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 2, py: 0.6, borderRadius: "50px", border: "1px solid rgba(108,99,255,0.4)", background: "rgba(108,99,255,0.1)" }}>
            <RocketLaunchIcon sx={{ fontSize: 13, color: "#6C63FF" }} />
            <Typography sx={{ color: "#6C63FF", fontWeight: 600, letterSpacing: 1, fontSize: "0.65rem" }}>
              NEXT-GEN SOFTWARE SOLUTIONS
            </Typography>
          </Box>

          <Typography sx={{ fontSize: { xs: "2rem", md: "3.2rem" }, fontWeight: 800, color: "#fff", lineHeight: 1.1, letterSpacing: -1 }}>
            We Build Software
            <br />
            <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              That Drives Growth
            </span>
          </Typography>

          <Typography sx={{ color: "rgba(255,255,255,0.5)", maxWidth: 480, fontWeight: 400, lineHeight: 1.7, fontSize: "0.9rem" }}>
            DevMind crafts powerful web & mobile applications, turning your ideas into scalable digital products.
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button variant="contained" endIcon={<ArrowForwardIcon />}
              sx={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: "50px", px: 3, py: 1.2, fontWeight: 700, textTransform: "none", fontSize: "0.85rem" }}>
              Start Your Project
            </Button>
            <Button variant="outlined"
              sx={{ borderColor: "rgba(255,255,255,0.2)", color: "#fff", borderRadius: "50px", px: 3, py: 1.2, fontWeight: 600, textTransform: "none", fontSize: "0.85rem", "&:hover": { borderColor: "#6C63FF", background: "rgba(108,99,255,0.1)" } }}>
              View Portfolio
            </Button>
          </Stack>

          <Stack direction="row" spacing={5} sx={{ pt: 3, borderTop: "1px solid rgba(255,255,255,0.08)", width: "100%", justifyContent: "center" }}>
            {[["50+", "Projects Done"], ["30+", "Happy Clients"], ["5+", "Years Experience"]].map(([num, label]) => (
              <Box key={label} textAlign="center">
                <Typography sx={{ fontWeight: 800, fontSize: "1.5rem", background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.4)", fontWeight: 500, fontSize: "0.7rem" }}>{label}</Typography>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
