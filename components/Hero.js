"use client";
import { Box, Container, Typography, Button, Stack, Grid } from "@mui/material";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { motion } from "framer-motion";

const m = motion.div;

const float = {
  animate: { y: [0, -12, 0] },
  transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
};

const floatSlow = {
  animate: { y: [0, -8, 0] },
  transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
};

const rotate = {
  animate: { rotate: [0, 360] },
  transition: { duration: 20, repeat: Infinity, ease: "linear" },
};

const pulse = {
  animate: { scale: [1, 1.08, 1], opacity: [0.5, 0.9, 0.5] },
  transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
};

export default function Hero() {
  return (
    <Box sx={{
      display: "flex", alignItems: "center",
      background: "linear-gradient(135deg, #05051a 0%, #0d0d2b 50%, #0a1628 100%)",
      position: "relative", overflow: "hidden",
      pt: { xs: "64px", md: "64px" }, pb: { xs: 4, md: 0 },
      minHeight: { md: "100vh" },
    }}>
      <Box sx={{ position: "absolute", width: { xs: 200, md: 400 }, height: { xs: 200, md: 400 }, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 70%)", top: -60, left: -60, pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", width: { xs: 150, md: 300 }, height: { xs: 150, md: 300 }, borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,207,0.1) 0%, transparent 70%)", bottom: -30, right: -30, pointerEvents: "none" }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 3, md: 0 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">

          {/* LEFT — Content */}
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={{ xs: 1.5, md: 2.5 }} alignItems={{ xs: "center", md: "flex-start" }} textAlign={{ xs: "center", md: "left" }}>

              <m initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.5, py: 0.5, borderRadius: "50px", border: "1px solid rgba(108,99,255,0.4)", background: "rgba(108,99,255,0.1)" }}>
                  <RocketLaunchIcon sx={{ fontSize: 12, color: "#6C63FF" }} />
                  <Typography sx={{ color: "#6C63FF", fontWeight: 600, letterSpacing: 1, fontSize: "0.6rem" }}>
                    SOFTWARE SOLUTIONS
                  </Typography>
                </Box>
              </m>

              <m initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                <Typography sx={{ fontSize: { xs: "1.7rem", sm: "2.2rem", md: "3rem" }, fontWeight: 800, color: "#fff", lineHeight: 1.15, letterSpacing: { xs: -0.5, md: -1 } }}>
                  We Build Software
                  <br />
                  <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    That Drives Growth
                  </span>
                </Typography>
              </m>

              <m initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
                <Typography sx={{ color: "rgba(255,255,255,0.5)", maxWidth: 420, fontWeight: 400, lineHeight: 1.7, fontSize: { xs: "0.8rem", md: "0.88rem" } }}>
                  DevMind crafts powerful web & mobile applications, turning your ideas into scalable digital products.
                </Typography>
              </m>

              <m initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ width: { xs: "100%", sm: "auto" } }}>
                  <Button variant="contained" endIcon={<ArrowForwardIcon />}
                    sx={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: "50px", px: 3, py: 1.1, fontWeight: 700, textTransform: "none", fontSize: "0.82rem" }}>
                    Start Your Project
                  </Button>
                  <Button variant="outlined"
                    sx={{ borderColor: "rgba(255,255,255,0.2)", color: "#fff", borderRadius: "50px", px: 3, py: 1.1, fontWeight: 600, textTransform: "none", fontSize: "0.82rem", "&:hover": { borderColor: "#6C63FF", background: "rgba(108,99,255,0.1)" } }}>
                    View Portfolio
                  </Button>
                </Stack>
              </m>

              <m initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }}>
                <Stack direction="row" spacing={{ xs: 4, md: 5 }} sx={{ pt: 1.5, borderTop: "1px solid rgba(255,255,255,0.08)", width: "100%" }}>
                  {[["50+", "Projects Done"], ["30+", "Happy Clients"], ["5+", "Years Experience"]].map(([num, label]) => (
                    <Box key={label} textAlign={{ xs: "center", md: "left" }}>
                      <Typography sx={{ fontWeight: 800, fontSize: { xs: "1.1rem", md: "1.4rem" }, background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</Typography>
                      <Typography sx={{ color: "rgba(255,255,255,0.4)", fontWeight: 500, fontSize: "0.62rem" }}>{label}</Typography>
                    </Box>
                  ))}
                </Stack>
              </m>

            </Stack>
          </Grid>

          {/* RIGHT — Animated Visual */}
          <Grid size={{ xs: 12, md: 6 }} sx={{ display: { xs: "none", md: "flex" }, justifyContent: "center", alignItems: "center" }}>
            <Box sx={{ position: "relative", width: 380, height: 380 }}>

              {/* Outer rotating ring */}
              <motion.div animate={rotate.animate} transition={rotate.transition}
                style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px dashed rgba(108,99,255,0.25)" }} />

              {/* Middle rotating ring */}
              <motion.div animate={{ rotate: [360, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: 30, borderRadius: "50%", border: "1px dashed rgba(62,207,207,0.2)" }} />

              {/* Pulsing glow center */}
              <motion.div animate={pulse.animate} transition={pulse.transition}
                style={{ position: "absolute", inset: 80, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.3) 0%, transparent 70%)" }} />

              {/* Center card */}
              <motion.div {...float}
                style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", zIndex: 2 }}>
                <Box sx={{
                  width: 140, height: 140, borderRadius: 4,
                  background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(62,207,207,0.1))",
                  border: "1px solid rgba(108,99,255,0.4)",
                  backdropFilter: "blur(10px)",
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 1,
                }}>
                  <Typography sx={{ fontSize: "2.5rem" }}>💻</Typography>
                  <Typography sx={{ color: "#fff", fontSize: "0.7rem", fontWeight: 700, letterSpacing: 1 }}>DEVMIND</Typography>
                  <Box sx={{ width: 40, height: 2, borderRadius: 1, background: "linear-gradient(135deg,#6C63FF,#3ECFCF)" }} />
                </Box>
              </motion.div>

              {/* Floating cards around */}
              {[
                { icon: "🌐", label: "Web Dev", top: "2%", left: "30%", delay: 0 },
                { icon: "📱", label: "Mobile", top: "30%", right: "0%", delay: 0.5 },
                { icon: "☁️", label: "Cloud", bottom: "5%", left: "30%", delay: 1 },
                { icon: "🎨", label: "UI/UX", top: "30%", left: "0%", delay: 1.5 },
              ].map(({ icon, label, top, left, right, bottom, delay }) => (
                <motion.div key={label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
                  style={{ position: "absolute", top, left, right, bottom }}>
                  <Box sx={{
                    px: 1.5, py: 1, borderRadius: 2,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(8px)",
                    display: "flex", alignItems: "center", gap: 0.8,
                    boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
                  }}>
                    <Typography sx={{ fontSize: "0.9rem" }}>{icon}</Typography>
                    <Typography sx={{ color: "rgba(255,255,255,0.7)", fontSize: "0.65rem", fontWeight: 600 }}>{label}</Typography>
                  </Box>
                </motion.div>
              ))}

              {/* Orbiting dot */}
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: 0 }}>
                <Box sx={{ position: "absolute", top: 10, left: "50%", width: 8, height: 8, borderRadius: "50%", background: "#6C63FF", boxShadow: "0 0 12px #6C63FF", transform: "translateX(-50%)" }} />
              </motion.div>

              <motion.div
                animate={{ rotate: [360, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: 20 }}>
                <Box sx={{ position: "absolute", bottom: 10, left: "50%", width: 6, height: 6, borderRadius: "50%", background: "#3ECFCF", boxShadow: "0 0 10px #3ECFCF", transform: "translateX(-50%)" }} />
              </motion.div>

            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
