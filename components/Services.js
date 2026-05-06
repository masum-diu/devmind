"use client";
import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";
import WebIcon from "@mui/icons-material/Web";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import CloudIcon from "@mui/icons-material/Cloud";
import BrushIcon from "@mui/icons-material/Brush";
import StorageIcon from "@mui/icons-material/Storage";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { FadeUp, FadeIn } from "@/components/Animations";

const services = [
  { icon: <WebIcon fontSize="small" />, title: "Web Development", desc: "Modern, fast and scalable web apps built with latest technologies." },
  { icon: <PhoneAndroidIcon fontSize="small" />, title: "Mobile Apps", desc: "Cross-platform iOS & Android apps with seamless user experience." },
  { icon: <CloudIcon fontSize="small" />, title: "Cloud Solutions", desc: "AWS & cloud infrastructure setup, deployment and management." },
  { icon: <BrushIcon fontSize="small" />, title: "UI/UX Design", desc: "Beautiful, intuitive designs that convert visitors into customers." },
  { icon: <StorageIcon fontSize="small" />, title: "Backend & APIs", desc: "Robust REST & GraphQL APIs with secure database architecture." },
  { icon: <AutoAwesomeIcon fontSize="small" />, title: "AI Integration", desc: "Smart AI-powered features to automate and enhance your product." },
];

export default function Services() {
  return (
    <Box sx={{
      display: "flex", alignItems: "center",
      background: "#07071f",
      py: { xs: 4, md: 10 },
      minHeight: { md: "100vh" },
    }}>
      <Container maxWidth="lg">
        <FadeUp>
        <Box textAlign="center" mb={{ xs: 3, md: 5 }}>
          <Typography sx={{ color: "#6C63FF", fontWeight: 700, letterSpacing: 3, fontSize: "0.62rem", textTransform: "uppercase" }}>WHAT WE DO</Typography>
          <Typography sx={{ fontWeight: 800, color: "#fff", mt: 0.5, fontSize: { xs: "1.4rem", sm: "1.7rem", md: "2.2rem" } }}>
            Our <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Services</span>
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.4)", mt: 0.8, maxWidth: 380, mx: "auto", fontSize: "0.78rem" }}>
            End-to-end software solutions tailored to your business needs.
          </Typography>
        </Box>
        </FadeUp>

        <Grid container spacing={{ xs: 1.5, md: 2 }}>
          {services.map(({ icon, title, desc }, i) => (
            <Grid size={{ xs: 6, sm: 6, md: 4 }} key={title}>
              <FadeUp delay={i * 0.08}>
              <Card sx={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 3, height: "100%", transition: "all 0.3s",
                "&:hover": { border: "1px solid rgba(108,99,255,0.5)", background: "rgba(108,99,255,0.07)", transform: "translateY(-3px)" }
              }}>
                <CardContent sx={{ p: { xs: 1.8, md: 2.5 }, "&:last-child": { pb: { xs: 1.8, md: 2.5 } } }}>
                  <Box sx={{ display: "inline-flex", p: { xs: 0.8, md: 1 }, borderRadius: 2, background: "rgba(108,99,255,0.15)", color: "#6C63FF", mb: 1 }}>
                    {icon}
                  </Box>
                  <Typography sx={{ color: "#fff", fontWeight: 700, mb: 0.5, fontSize: { xs: "0.75rem", md: "0.88rem" } }}>{title}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.45)", fontSize: { xs: "0.68rem", md: "0.76rem" }, lineHeight: 1.5, display: { xs: "none", sm: "block" } }}>{desc}</Typography>
                </CardContent>
              </Card>
              </FadeUp>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
