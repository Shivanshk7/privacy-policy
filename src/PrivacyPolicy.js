import React from "react";
import {
  Container,
  Typography,
  Box,
  Paper,
  Divider,
} from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import SecurityIcon from "@mui/icons-material/Security";
import ShareIcon from "@mui/icons-material/Share";
import StorageIcon from "@mui/icons-material/Storage";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import SettingsIcon from "@mui/icons-material/Settings";
import PeopleIcon from "@mui/icons-material/People";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import UpdateIcon from "@mui/icons-material/Update";
import EmailIcon from "@mui/icons-material/Email";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "1. Information We Collect",
      icon: <InfoIcon color="primary" />,
      content: (
        <>
          <Typography variant="body1" paragraph>
            When you use TrackMate, we may collect the following information:
          </Typography>
          <ul>
            <li>
              <b>Personal Information:</b> Mobile number (for login/sign-up via
              OTP), User type selection (User A or User B).
            </li>
            <li>
              <b>Location Data:</b> Real-time GPS location of your device, required
              to enable live tracking features. Location data is shared only
              according to your role (User A or User B).
            </li>
            <li>
              <b>Device Information:</b> Device type, operating system, and app
              usage logs (to improve app performance).
            </li>
          </ul>
        </>
      ),
    },
    {
      title: "2. How We Use Your Information",
      icon: <VerifiedUserIcon color="primary" />,
      content: (
        <ul>
          <li>Provide live location tracking between User A and User B.</li>
          <li>Authenticate users during login/sign-up.</li>
          <li>Improve app performance, reliability, and security.</li>
          <li>Prevent unauthorized access and ensure safe usage.</li>
        </ul>
      ),
    },
    {
      title: "3. Data Sharing & Access Control",
      icon: <ShareIcon color="primary" />,
      content: (
        <ul>
          <li>User A can only view the live locations of all User B.</li>
          <li>User B can view the live locations of all User A and other User B.</li>
          <li>We do not sell, rent, or trade your personal information.</li>
          <li>Data may be shared with providers (Firebase, Google Maps).</li>
        </ul>
      ),
    },
    {
      title: "4. Data Storage & Security",
      icon: <SecurityIcon color="primary" />,
      content: (
        <Typography variant="body1" paragraph>
          All user data is stored securely in Firebase Authentication and Firestore
          Database with encryption and security best practices. Location data is
          stored temporarily for live tracking only.
        </Typography>
      ),
    },
    {
      title: "5. Permissions Required",
      icon: <SettingsIcon color="primary" />,
      content: (
        <ul>
          <li>
            <b>Location Access:</b> For continuous live tracking.
          </li>
          <li>
            <b>Internet Access:</b> To update and display location data on Google
            Maps in real time.
          </li>
        </ul>
      ),
    },
    {
      title: "6. User Choices & Controls",
      icon: <PeopleIcon color="primary" />,
      content: (
        <ul>
          <li>You may choose to deny location permission, but some features won’t work.</li>
          <li>You can stop location sharing anytime by disabling GPS.</li>
          <li>
            Request account deletion at{" "}
            <a
              href="mailto:amanpreetb@estreet.in"
              style={{ textDecoration: "none", color: "#1976d2" }}
            >
              amanpreetb@estreet.in
            </a>.
          </li>
        </ul>
      ),
    },
    {
      title: "7. Third-Party Services",
      icon: <StorageIcon color="primary" />,
      content: (
        <>
          <Typography variant="body1" paragraph>
            TrackMate integrates with:
          </Typography>
          <ul>
            <li><b>Firebase (Google LLC):</b> For authentication & database.</li>
            <li><b>Google Maps SDK:</b> For live map visualization.</li>
          </ul>
        </>
      ),
    },
    {
      title: "8. Children’s Privacy",
      icon: <ChildCareIcon color="primary" />,
      content: (
        <Typography variant="body1" paragraph>
          TrackMate is not intended for children under 13. We do not knowingly
          collect children’s data. If found, it will be deleted immediately.
        </Typography>
      ),
    },
    {
      title: "9. Changes to This Privacy Policy",
      icon: <UpdateIcon color="primary" />,
      content: (
        <Typography variant="body1" paragraph>
          We may update this Privacy Policy. Updates will be posted here with a new
          “Effective Date.”
        </Typography>
      ),
    },
    {
      title: "10. Contact Us",
      icon: <EmailIcon color="primary" />,
      content: (
        <>
          <Typography variant="body1" paragraph>
            For any questions, contact us at:
          </Typography>
          <Typography variant="body1">
            📩{" "}
            <a
              href="mailto:amanpreetb@estreet.in"
              style={{ textDecoration: "none", color: "#1976d2", fontWeight: "bold" }}
            >
              amanpreetb@estreet.in
            </a>
          </Typography>
        </>
      ),
    },
  ];

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      {/* Title */}
      <Box
        sx={{
          textAlign: "center",
          mb: 6,
          py: 3,
          borderRadius: 2,
          background: "linear-gradient(90deg, #00FFC6, #007BFF)", // logo ke mix colors
          color: "white",
          boxShadow: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold">
          TrackMate Privacy Policy
        </Typography>
        <Divider sx={{ backgroundColor: "white", mt: 2, opacity: 0.4 }} />
      </Box>


      {/* Sections */}
      {sections.map((section, index) => (
        <Paper
          key={index}
          elevation={3}
          sx={{
            p: 3,
            mb: 4,
            borderRadius: 3,
            transition: "0.3s",
            "&:hover": { transform: "translateY(-4px)", boxShadow: 6 },
          }}
        >
          <Box display="flex" alignItems="center" mb={2}>
            {section.icon}
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ ml: 1 }}
            >
              {section.title}
            </Typography>
          </Box>
          {section.content}
        </Paper>
      ))}
    </Container>
  );
};

export default PrivacyPolicy;
