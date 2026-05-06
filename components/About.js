"use client";
import { Box, Container, Typography, Grid, Stack } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const points = ["Agile Development Process", "Dedicated Project Manager", "On-time Delivery", "Post-launch Support", "Transparent Communication", "Scalable Architecture"];

export default function About() {
  return (
    <Box sx={{ height: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "linear-gradient(135deg, #05051a, #0d0d2b)" }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: "relative" }}>
              <Box sx={{
                width: "100%", height: 320, borderRadius: 4,
                background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(62,207,207,0.1))",
                border: "1px solid rgba(108,99,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Typography sx={{ fontSize: "6rem", opacity: 0.15 }}>💡</Typography>
              </Box>
              <Box sx={{ position: "absolute", bottom: -16, right: -16, background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: 3, p: 2, textAlign: "center" }}>
                <Typography sx={{ fontWeight: 800, color: "#fff", fontSize: "1.4rem" }}>5+</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.8)", fontWeight: 600, fontSize: "0.7rem" }}>Years of Excellence</Typography>
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Typography sx={{ color: "#6C63FF", fontWeight: 700, letterSpacing: 3, fontSize: "0.65rem", textTransform: "uppercase" }}>WHO WE ARE</Typography>
            <Typography sx={{ fontWeight: 800, color: "#fff", mt: 0.5, mb: 2, fontSize: { xs: "1.6rem", md: "2.2rem" }, lineHeight: 1.2 }}>
              Building Digital
              <br />
              <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Excellence
              </span>
            </Typography>
            <Typography sx={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8, mb: 3, fontSize: "0.85rem" }}>
              DevMind is a software solutions company passionate about building products that make a difference. We combine technical expertise with creative thinking to deliver exceptional digital experiences.
            </Typography>

            <Grid container spacing={1}>
              {points.map((point) => (
                <Grid size={{ xs: 12, sm: 6 }} key={point}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: "#6C63FF", fontSize: 16 }} />
                    <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.8rem", fontWeight: 500 }}>{point}</Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
