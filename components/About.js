"use client";
import { Box, Container, Typography, Grid, Stack } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { SlideLeft, SlideRight, FadeUp } from "@/components/Animations";

const points = ["Agile Development Process", "Dedicated Project Manager", "On-time Delivery", "Post-launch Support", "Transparent Communication", "Scalable Architecture"];

export default function About() {
  return (
    <Box sx={{
      display: "flex", alignItems: "center",
      background: "linear-gradient(135deg, #05051a, #0d0d2b)",
      py: { xs: 4, md: 10 },
      minHeight: { md: "100vh" },
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">

          {/* Image — desktop only */}
          <Grid size={{ xs: 12, md: 6 }} sx={{ display: { xs: "none", md: "block" } }}>
            <SlideLeft>
            <Box sx={{ position: "relative" }}>
              <Box sx={{
                width: "100%", height: 300, borderRadius: 4,
                background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(62,207,207,0.1))",
                border: "1px solid rgba(108,99,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center"
              }}>
                <Typography sx={{ fontSize: "5rem", opacity: 0.15 }}>💡</Typography>
              </Box>
              <Box sx={{ position: "absolute", bottom: -14, right: -14, background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: 3, p: 1.8, textAlign: "center" }}>
                <Typography sx={{ fontWeight: 800, color: "#fff", fontSize: "1.3rem" }}>5+</Typography>
                <Typography sx={{ color: "rgba(255,255,255,0.85)", fontWeight: 600, fontSize: "0.65rem" }}>Years of Excellence</Typography>
              </Box>
            </Box>
            </SlideLeft>
          </Grid>

          {/* Content */}
          <Grid size={{ xs: 12, md: 6 }}>
            <SlideRight>
            <Typography sx={{ color: "#6C63FF", fontWeight: 700, letterSpacing: 3, fontSize: "0.62rem", textTransform: "uppercase" }}>WHO WE ARE</Typography>
            <Typography sx={{ fontWeight: 800, color: "#fff", mt: 0.5, mb: { xs: 2, md: 2.5 }, fontSize: { xs: "1.4rem", sm: "1.7rem", md: "2.2rem" }, lineHeight: 1.2 }}>
              Building Digital
              <br />
              <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Excellence
              </span>
            </Typography>

            {/* Mobile stats */}
            <Stack direction="row" spacing={3} sx={{ display: { xs: "flex", md: "none" }, mb: 2.5 }}>
              {[["5+", "Years"], ["50+", "Projects"], ["30+", "Clients"]].map(([num, label]) => (
                <Box key={label} textAlign="center">
                  <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: "0.6rem" }}>{label}</Typography>
                </Box>
              ))}
            </Stack>

            <Typography sx={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.8, mb: { xs: 2.5, md: 3 }, fontSize: { xs: "0.78rem", md: "0.84rem" } }}>
              DevMind is a software solutions company passionate about building products that make a difference. We combine technical expertise with creative thinking to deliver exceptional digital experiences.
            </Typography>

            <Grid container spacing={{ xs: 1, md: 1.2 }}>
              {points.map((point) => (
                <Grid size={{ xs: 12, sm: 6 }} key={point}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircleIcon sx={{ color: "#6C63FF", fontSize: 14, flexShrink: 0 }} />
                    <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: { xs: "0.72rem", md: "0.78rem" }, fontWeight: 500 }}>{point}</Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
            </SlideRight>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
