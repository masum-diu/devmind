"use client";
import { Box, Container, Typography, Grid, Card, CardContent } from "@mui/material";
import WebIcon from "@mui/icons-material/Web";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import CloudIcon from "@mui/icons-material/Cloud";
import BrushIcon from "@mui/icons-material/Brush";
import StorageIcon from "@mui/icons-material/Storage";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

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
    <Box sx={{ height: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "#07071f" }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={4}>
          <Typography sx={{ color: "#6C63FF", fontWeight: 700, letterSpacing: 3, fontSize: "0.65rem", textTransform: "uppercase" }}>WHAT WE DO</Typography>
          <Typography sx={{ fontWeight: 800, color: "#fff", mt: 0.5, fontSize: { xs: "1.6rem", md: "2.2rem" } }}>
            Our <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Services</span>
          </Typography>
          <Typography sx={{ color: "rgba(255,255,255,0.4)", mt: 1, maxWidth: 400, mx: "auto", fontSize: "0.82rem" }}>
            End-to-end software solutions tailored to your business needs.
          </Typography>
        </Box>

        <Grid container spacing={2}>
          {services.map(({ icon, title, desc }) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={title}>
              <Card sx={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 3, height: "100%", transition: "all 0.3s",
                "&:hover": { border: "1px solid rgba(108,99,255,0.5)", background: "rgba(108,99,255,0.07)", transform: "translateY(-4px)" }
              }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: "inline-flex", p: 1, borderRadius: 2, background: "rgba(108,99,255,0.15)", color: "#6C63FF", mb: 1.5 }}>
                    {icon}
                  </Box>
                  <Typography sx={{ color: "#fff", fontWeight: 700, mb: 0.8, fontSize: "0.9rem" }}>{title}</Typography>
                  <Typography sx={{ color: "rgba(255,255,255,0.45)", fontSize: "0.78rem", lineHeight: 1.6 }}>{desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
