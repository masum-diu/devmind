"use client";
import { Box, Container, Typography, TextField, Button, Stack, Grid } from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import TwitterIcon from "@mui/icons-material/Twitter";

const inputSx = {
  "& .MuiOutlinedInput-root": {
    color: "#fff",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.04)",
    fontSize: "0.85rem",
    "& fieldset": { borderColor: "rgba(255,255,255,0.08)" },
    "&:hover fieldset": { borderColor: "rgba(108,99,255,0.6)" },
    "&.Mui-focused fieldset": { borderColor: "#6C63FF", borderWidth: 1 },
  },
  "& .MuiInputLabel-root": { color: "rgba(255,255,255,0.25)", fontSize: "0.82rem" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#6C63FF" },
};

const contacts = [
  { icon: <EmailIcon sx={{ fontSize: 18 }} />, label: "Email", value: "hello@devmind.com", color: "#6C63FF" },
  { icon: <PhoneIcon sx={{ fontSize: 18 }} />, label: "Phone", value: "+1 (555) 000-0000", color: "#3ECFCF" },
  { icon: <LocationOnIcon sx={{ fontSize: 18 }} />, label: "Office", value: "San Francisco, CA", color: "#FF6B6B" },
];

const socials = [
  { icon: <GitHubIcon sx={{ fontSize: 18 }} />, href: "#" },
  { icon: <LinkedInIcon sx={{ fontSize: 18 }} />, href: "#" },
  { icon: <TwitterIcon sx={{ fontSize: 18 }} />, href: "#" },
];

export default function Contact() {
  return (
    <Box sx={{ height: "100vh", display: "flex", alignItems: "center", overflow: "hidden", background: "#07071f", position: "relative" }}>
      {/* bg glows */}
      <Box sx={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(108,99,255,0.08) 0%, transparent 70%)", top: -150, right: -100, pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", width: 350, height: 350, borderRadius: "50%", background: "radial-gradient(circle, rgba(62,207,207,0.07) 0%, transparent 70%)", bottom: -80, left: -80, pointerEvents: "none" }} />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={4} alignItems="stretch">

          {/* LEFT PANEL */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", p: { xs: 3, md: 4 }, borderRadius: 4, background: "linear-gradient(145deg, rgba(108,99,255,0.12), rgba(62,207,207,0.05))", border: "1px solid rgba(108,99,255,0.2)" }}>
              
              {/* Top */}
              <Box>
                <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1.5, py: 0.5, borderRadius: "50px", border: "1px solid rgba(108,99,255,0.3)", background: "rgba(108,99,255,0.08)", mb: 2 }}>
                  <Box sx={{ width: 5, height: 5, borderRadius: "50%", background: "#6C63FF", boxShadow: "0 0 6px #6C63FF" }} />
                  <Typography sx={{ color: "#6C63FF", fontWeight: 700, letterSpacing: 2, fontSize: "0.6rem" }}>GET IN TOUCH</Typography>
                </Box>

                <Typography sx={{ fontWeight: 800, color: "#fff", lineHeight: 1.15, fontSize: { xs: "1.5rem", md: "2rem" }, mb: 1.5 }}>
                  Let&apos;s Build
                  <br />
                  <span style={{ background: "linear-gradient(135deg,#6C63FF,#3ECFCF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Something Great
                  </span>
                </Typography>

                <Typography sx={{ color: "rgba(255,255,255,0.35)", fontSize: "0.8rem", lineHeight: 1.8, maxWidth: 320, mb: 3 }}>
                  Have a project in mind? Drop us a message and we&apos;ll get back to you within 24 hours.
                </Typography>

                {/* Contact items */}
                <Stack spacing={1.5}>
                  {contacts.map(({ icon, label, value, color }) => (
                    <Stack key={label} direction="row" spacing={1.5} alignItems="center">
                      <Box sx={{ p: 1, borderRadius: "8px", background: `${color}15`, color, display: "flex", flexShrink: 0 }}>{icon}</Box>
                      <Box>
                        <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: "0.6rem", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>{label}</Typography>
                        <Typography sx={{ color: "#fff", fontSize: "0.82rem", fontWeight: 500 }}>{value}</Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </Box>

              {/* Bottom - socials + badge */}
              <Box>
                <Box sx={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.06)", my: 2.5 }} />
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1}>
                    {socials.map(({ icon, href }, i) => (
                      <Box key={i} component="a" href={href} sx={{ p: 1, borderRadius: "8px", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.4)", display: "flex", transition: "all 0.2s", "&:hover": { borderColor: "#6C63FF", color: "#6C63FF", background: "rgba(108,99,255,0.1)" } }}>
                        {icon}
                      </Box>
                    ))}
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 6, height: 6, borderRadius: "50%", background: "#3ECFCF", boxShadow: "0 0 8px #3ECFCF" }} />
                    <Typography sx={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem" }}>Reply within <strong style={{ color: "#3ECFCF" }}>24hrs</strong></Typography>
                  </Stack>
                </Stack>
              </Box>
            </Box>
          </Grid>

          {/* RIGHT PANEL - Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)", height: "100%" }}>
              <Typography sx={{ color: "#fff", fontWeight: 700, fontSize: "1rem", mb: 0.5 }}>Send a Message</Typography>
              <Typography sx={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", mb: 3 }}>Fill out the form below and we&apos;ll reach out shortly.</Typography>

              <Grid container spacing={2}>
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
                      background: "linear-gradient(135deg,#6C63FF,#3ECFCF)",
                      borderRadius: "10px", py: 1.4, fontWeight: 700,
                      textTransform: "none", fontSize: "0.88rem",
                      boxShadow: "0 6px 24px rgba(108,99,255,0.3)",
                      "&:hover": { boxShadow: "0 10px 36px rgba(108,99,255,0.5)", transform: "translateY(-2px)" },
                      transition: "all 0.3s",
                    }}>
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
