import { Box, Button, Typography, useTheme } from "@mui/material";
import { Edit } from "@mui/icons-material";
import { tokens } from "../../../assets/theme";
import { profile } from "../../../config/account";

const PersonalInformation = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <>
      <Box className="settingWrapper">
        <Box>
          <Typography variant="h5">Account Information</Typography>
        </Box>
        <Box className="settingLayout threeRows">
          <Box className="settingItem">
            <Typography color={colors.grey[300]} variant="h6">
              First Name
            </Typography>
            <Typography variant="h5">{profile.firstName}</Typography>
          </Box>
          <Box className="settingItem">
            <Typography color={colors.grey[300]} variant="h6">
              Email Address
            </Typography>
            <Typography variant="h5">{profile.email}</Typography>
          </Box>
          <Box className="settingItem">
            <Typography color={colors.grey[300]} variant="h6">
              Bio
            </Typography>
            <Typography variant="h5">{profile.role}</Typography>
          </Box>
          <Box className="settingItem">
            <Typography color={colors.grey[300]} variant="h6">
              Last Name
            </Typography>
            <Typography variant="h5">{profile.lastName}</Typography>
          </Box>
          <Box className="settingItem">
            <Typography color={colors.grey[300]} variant="h6">
              Founded
            </Typography>
            <Typography variant="h5">{profile.founded}</Typography>
          </Box>
          <Box className="settingItem">
            <Typography color={colors.grey[300]} variant="h6">
              Phone Number
            </Typography>
            <Typography variant="h5">{profile.phone}</Typography>
          </Box>
          <Box className="settingItem btn">
            <Button color="success" endIcon={<Edit />} variant="outlined">
              <Typography variant="h6">Edit</Typography>
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default PersonalInformation;
