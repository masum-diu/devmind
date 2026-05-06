"use client";
import { Box, Container, Typography, TextField, Button, Stack, Grid } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";
import { SlideLeft, SlideRight } from "@/components/Animations";

const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: "#fff", borderRadius: "10px", background: "rgba(255,255,255,0.04)", fontSize: "0.82rem",
    "& fieldset": { borderColor: "rgba(255,255,255,0.08)" },
    "&:hover fieldset": { borderColor: "rgba(108,99,255,0.6)" },
    "&.Mui-focused fieldset": { borderColor: "#6C63FF", borderWidth: 1 },
  },
  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.25)", fontSize: "0.8rem" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#6C63FF" },
};

const contacts = [
  { icon: <EmailIcon sx={{ fontSize: 15 }} />, label: "Email", value: "hello@devmind.com", color: "#6C63FF" },
  { icon: <PhoneIcon sx={{ fontSize: 15 }} />, label: "Phone", value: "+1 (555) 000-0000", color: "#3ECFCF" },
  { icon: <LocationOnIcon sx={{ fontSize: 15 }} />, label: "Office", value: "San Francisco, CA", color: "#FF6B6B" },
];

const socials = [
  { icon: <GitHubIcon sx={{ fontSize: 15 }} />, href: "#" },
  { icon: <LinkedInIcon sx={{ fontSize: 15 }} />, href: "#" },
  { icon: <TwitterIcon sx={{ fontSize: 15 }} />, href: "#" },
];

export default function Contact() {
  return (
    <Box sx={{
      display: "flex", alignItems: "center",
      background: "#07071f", position: "relative", overflow: "hidden",
      py: { xs: 4, md: 10 },
      minHeight: { md: "100vh" },
    }}>
      <Box sx={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%)", top: -100, right: -80, pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,207,0.07) 0%, transparent 70%)", bottom: -60, left: -60, pointerEvents: "none" }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={{ xs: 3, md: 4 }} alignItems="stretch">

          {/* LEFT PANEL */}
          <Grid size={{ xs: 12, md: 5 }}>
            <SlideLeft>
            <Box sx={{
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              p: { xs: 3, md: 4 }, borderRadius: 4,
              background: "linear-gradient(145deg, rgba(108,99,255,0.12), rgba(62,207,207,0.05))",
              border: "1px solid rgba(108,99,255,0.2)", height: "100%",
            }}>
              <Box>
                <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.5, py: 0.5, borderRadius: "50px", border: "1px solid rgba(108,99,255,0.3)", background: "rgba(108,99,255,0.08)", mb: 2 }}>
                  <Box sx={{ width: 5, height: 5, borderRadius: "50%", background: "#6C63FF", boxShadow: "0 0 6px #6C63FF" }} />
                  <Typography sx={{ color: "#6C63FF", fontWeight: 700, letterSpacing: 2, fontSize: "0.58rem" }}>GET IN TOUCH</Typography>
                </Box>

                <Typography sx={{ fontWeight: 800, color: "#fff", lineHeight: 1.15, fontSize: { xs: "1.4rem", md: "1.8rem" }, mb: 1.5 }}>
                  Let&apos;s Build
                  <br />
                  <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Something Great
                  </span>
                </Typography>

                <Typography sx={{ color: "rgba(255,255,255,0.35)", fontSize: "0.75rem", lineHeight: 1.8, mb: 2.5 }}>
                  Have a project in mind? Drop us a message and we&apos;ll get back to you within 24 hours.
                </Typography>

                <Stack spacing={1.2}>
                  {contacts.map(({ icon, label, value, color }) => (
                    <Stack key={label} direction="row" spacing={1.2} alignItems="center">
                      <Box sx={{ p: 0.8, borderRadius: "7px", background: `${color}15`, color, display: "flex", flexShrink: 0 }}>{icon}</Box>
                      <Box>
                        <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: "0.55rem", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>{label}</Typography>
                        <Typography sx={{ color: "#fff", fontSize: { xs: "0.75rem", md: "0.8rem" }, fontWeight: 500 }}>{value}</Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Box>

              <Box>
                <Box sx={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.06)", my: 2.5 }} />
                <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
                  <Stack direction="row" spacing={0.8}>
                    {socials.map(({ icon, href }, i) => (
                      <Box key={i} component="a" href={href} sx={{ p: 0.8, borderRadius: "7px", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)", display: "flex", transition: "all 0.2s", "&:hover": { borderColor: "#6C63FF", color: "#6C63FF", background: "rgba(108,99,255,0.1)" } }}>
                        {icon}
                      </Box>
                    ))}
                  </Stack>
                  <Stack direction="row" spacing={0.8} alignItems="center">
                    <Box sx={{ width: 5, height: 5, borderRadius: "50%", background: "#3ECFCF", boxShadow: "0 0 6px #3ECFCF" }} />
                    <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: "0.68rem" }}>Reply within <strong style={{ color: "#3ECFCF" }}>24hrs</strong></Typography>
                  </Stack>
                </Stack>
              </Box>
            </Box>
            </SlideLeft>
          </Grid>

          {/* RIGHT PANEL */}
          <Grid size={{ xs: 12, md: 7 }}>
            <SlideRight>
            <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", height: "100%" }}>
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: { xs: "0.9rem", md: "1rem" }, mb: 0.5 }}>Send a Message</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: "0.7rem", mb: 2.5 }}>Fill out the form below and we&apos;ll reach out shortly.</Typography>

              <Grid container spacing={1.5}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Full Name" variant="outlined" sx={inputSx} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Email Address" variant="outlined" sx={inputSx} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Phone Number" variant="outlined" sx={inputSx} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth label="Budget Range" variant="outlined" sx={inputSx} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth label="Project Title" variant="outlined" sx={inputSx} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth label="Tell us about your project..." variant="outlined" multiline rows={3} sx={inputSx} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Button fullWidth variant="contained" endIcon={<ArrowForwardIcon />}
                    sx={{
                      background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", borderRadius: "10px",
                      py: 1.4, fontWeight: 700, textTransform: "none", fontSize: "0.85rem",
                      boxShadow: "0 6px 24px rgba(108,99,255,0.3)",
                      "&:hover": { boxShadow: "0 10px 36px rgba(108,99,255,0.5)", transform: "translateY(-2px)" },
                      transition: "all 0.3s",
                    }}>
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </Box>
            </SlideRight>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
