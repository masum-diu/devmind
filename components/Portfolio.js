"use client";
import { Box, Container, Typography, Stack, Chip, Grid } from "@mui/material";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { FadeUp, ScaleIn } from "@/components/Animations";

const projects = [
  {
    name: "PTA Agro Park",
    url: "https://ptaagro.com",
    category: "Eco Tourism Platform",
    desc: "An eco-tourism destination web app for PTA Agro Park in Kasba, Brahmanbaria, Bangladesh. Features online ticket booking, gallery, interactive map, camping & eco trail info.",
    tags: ["Eco Tourism", "Ticket Booking", "Next.js", "MUI"],
    color: "#4CAF50",
    num: "01",
    location: "Kasba, Brahmanbaria, Bangladesh",
  },
  {
    name: "Nishaans",
    url: "https://nishaans.com",
    category: "E-Commerce Platform",
    desc: "A full-featured e-commerce shopping platform based in Dhaka, Bangladesh. Brings global products closer with focus on quality, affordability and everyday lifestyle items.",
    tags: ["E-Commerce", "Shopping", "Next.js", "MUI"],
    color: "#C7AB8B",
    num: "02",
    location: "Dhaka, Bangladesh",
  },
];

export default function Portfolio() {
  return (
    <Box sx={{
      display: "flex", alignItems: "center",
      background: "linear-gradient(135deg, #05051a, #0d0d2b)",
      py: { xs: 4, md: 10 },
      minHeight: { md: "100vh" },
      position: "relative", overflow: "hidden",
    }}>
      <Box sx={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.07) 0%, transparent 70%)", top: -100, right: -100, pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,207,0.06) 0%, transparent 70%)", bottom: -80, left: -80, pointerEvents: "none" }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>

        {/* Header */}
        <FadeUp>
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ xs: "flex-start", sm: "flex-end" }} mb={{ xs: 4, md: 6 }}>
          <Box>
            <Typography sx={{ color: "#6C63FF", fontWeight: 700, letterSpacing: 3, fontSize: "0.62rem", textTransform: "uppercase" }}>OUR WORK</Typography>
            <Typography sx={{ fontWeight: 800, color: "#fff", mt: 0.5, fontSize: { xs: "1.4rem", sm: "1.7rem", md: "2.2rem" }, lineHeight: 1.2 }}>
              Live{" "}
              <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Projects
              </span>
            </Typography>
          </Box>
          <Stack direction="row" spacing={0.8} alignItems="center" sx={{ mt: { xs: 1, sm: 0 } }}>
            <Box sx={{ width: 6, height: 6, borderRadius: "50%", background: "#4CAF50", boxShadow: "0 0 8px #4CAF50" }} />
            <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: "0.72rem" }}>2 projects live & running</Typography>
          </Stack>
        </Stack>
        </FadeUp>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {projects.map(({ name, url, category, desc, tags, color, num, location }, i) => (
            <Grid size={{ xs: 12, md: 6 }} key={name}>
              <ScaleIn delay={i * 0.15}>
              <Box
                component="a" href={url} target="_blank" rel="noopener noreferrer"
                sx={{
                  display: "block", textDecoration: "none",
                  p: { xs: 2.5, md: 3 }, borderRadius: 4,
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  height: "100%",
                  transition: "all 0.3s",
                  "&:hover": {
                    border: `1px solid ${color}40`,
                    background: `${color}08`,
                    transform: "translateY(-4px)",
                    boxShadow: `0 12px 40px ${color}15`,
                  },
                  "&:hover .arrow-icon": { transform: "translate(3px, -3px)", color },
                  "&:hover .proj-num": { color },
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Box sx={{ background: `${color}15`, border: `1px solid ${color}30`, px: 1.2, py: 0.4, borderRadius: "6px" }}>
                    <Typography sx={{ color, fontSize: "0.6rem", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>
                      {category}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography className="proj-num" sx={{ color: "rgba(255,255,255,0.12)", fontSize: "1.8rem", fontWeight: 800, lineHeight: 1, transition: "color 0.3s" }}>
                      {num}
                    </Typography>
                    <OpenInNewIcon className="arrow-icon" sx={{ color: "rgba(255,255,255,0.2)", fontSize: 16, transition: "all 0.3s" }} />
                  </Stack>
                </Stack>

                <Typography sx={{ color: "#fff", fontWeight: 800, fontSize: { xs: "1rem", md: "1.15rem" }, mb: 1, lineHeight: 1.3 }}>
                  {name}
                </Typography>

                <Typography sx={{ color: "rgba(255,255,255,0.45)", fontSize: { xs: "0.74rem", md: "0.78rem" }, lineHeight: 1.8, mb: 2 }}>
                  {desc}
                </Typography>

                <Stack direction="row" spacing={0.8} flexWrap="wrap" gap={0.8} mb={2.5}>
                  {tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" sx={{
                      background: `${color}12`, color, border: `1px solid ${color}25`,
                      fontSize: "0.62rem", fontWeight: 600, height: 20, borderRadius: "5px",
                    }} />
                  ))}
                </Stack>

                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={0.8} alignItems="center">
                    <Box sx={{ width: 6, height: 6, borderRadius: "50%", background: "#4CAF50", boxShadow: "0 0 8px #4CAF50" }} />
                    <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: "0.65rem", fontWeight: 600 }}>LIVE</Typography>
                  </Stack>
                  <Typography sx={{ color: "rgba(255,255,255,0.25)", fontSize: "0.65rem" }}>📍 {location}</Typography>
                </Stack>
              </Box>
              </ScaleIn>
            </Grid>
          ))}
        </Grid>

      </Container>
    </Box>
  );
}
