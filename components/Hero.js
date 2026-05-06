"use client";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Hero() {
  return (
    <Box sx={{
      height: { xs: "auto", md: "100vh" },
      minHeight: { xs: "100svh", md: "unset" },
      display: "flex", alignItems: "center",
      background: "linear-gradient(135deg, #05051a 0%, #0d0d2b 50%, #0a1628 100%)",
      position: "relative", overflow: "hidden",
      pt: { xs: "80px", md: 0 }, pb: { xs: 6, md: 0 },
    }}>
      <Box sx={{ position: "absolute", width: { xs: 200, md: 400 }, height: { xs: 200, md: 400 }, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)", top: -60, left: -60, pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", width: { xs: 150, md: 300 }, height: { xs: 150, md: 300 }, borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,207,0.1) 0%, transparent 70%)", bottom: -30, right: -30, pointerEvents: "none" }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Stack spacing={{ xs: 2, md: 3 }} alignItems="center" textAlign="center">

          <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.5, py: 0.5, borderRadius: "50px", border: "1px solid rgba(108,99,255,0.4)", background: "rgba(108,99,255,0.1)" }}>
            <RocketLaunchIcon sx={{ fontSize: 12, color: "#6C63FF" }} />
            <Typography sx={{ color: "#6C63FF", fontWeight: 600, letterSpacing: 1, fontSize: "0.6rem" }}>
              NEXT-GEN SOFTWARE SOLUTIONS
            </Typography>
          </Box>

          <Typography sx={{ fontSize: { xs: "1.7rem", sm: "2.2rem", md: "3.2rem" }, fontWeight: 800, color: "#fff", lineHeight: 1.15, letterSpacing: { xs: -0.5, md: -1 } }}>
            We Build Software
            <br />
            <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              That Drives Growth
            </span>
          </Typography>

          <Typography sx={{ color: "rgba(255,255,255,0.5)", maxWidth: { xs: "100%", md: 480 }, fontWeight: 400, lineHeight: 1.7, fontSize: { xs: "0.8rem", md: "0.88rem" }, px: { xs: 1, md: 0 } }}>
            DevMind crafts powerful web & mobile applications, turning your ideas into scalable digital products.
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ width: { xs: "100%", sm: "auto" } }}>
            <Button variant="contained" endIcon={<ArrowForwardIcon />}
              sx={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: "50px", px: { xs: 3, md: 3.5 }, py: 1.1, fontWeight: 700, textTransform: "none", fontSize: "0.82rem" }}>
              Start Your Project
            </Button>
            <Button variant="outlined"
              sx={{ borderColor: "rgba(255,255,255,0.2)", color: "#fff", borderRadius: "50px", px: { xs: 3, md: 3.5 }, py: 1.1, fontWeight: 600, textTransform: "none", fontSize: "0.82rem", "&:hover": { borderColor: "#6C63FF", background: "rgba(108,99,255,0.1)" } }}>
              View Portfolio
            </Button>
          </Stack>

          <Stack direction="row" spacing={{ xs: 4, md: 5 }} sx={{ pt: 2.5, borderTop: "1px solid rgba(255,255,255,0.08)", width: "100%", justifyContent: "center" }}>
            {[["50+", "Projects Done"], ["30+", "Happy Clients"], ["5+", "Years Experience"]].map(([num, label]) => (
              <Box key={label} textAlign="center">
                <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.1rem", md: "1.4rem" }, background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.4)", fontWeight: 500, fontSize: "0.62rem" }}>{label}</Typography>
              </Box>
            ))}
          </Stack>

        </Stack>
      </Container>
    </Box>
  );
}
