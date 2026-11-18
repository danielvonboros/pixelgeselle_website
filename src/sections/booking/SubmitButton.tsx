import { Box, Button } from "@mui/material";
import Icon from "../../components/icon/Icon";
import { hop } from "../../theme/keyframes";
import { colors, motion } from "../../theme/tokens";

interface SubmitButtonProps {
  label: string;
  sendingLabel: string;
  sending: boolean;
  disabled: boolean;
}

// Absende-Knopf des Kontaktformulars. Während des Sendens hüpfen drei Pixel.
const SubmitButton = ({ label, sendingLabel, sending, disabled }: SubmitButtonProps) => (
  <Button
    type="submit"
    variant="contained"
    size="large"
    disabled={sending || disabled}
    endIcon={sending ? undefined : <Icon name="arrowRight" size={18} />}
    sx={{
      minWidth: 220,
      bgcolor: colors.ink,
      color: colors.paper,
      "&:hover": { bgcolor: colors.inkRaised },
      "&.Mui-disabled": { bgcolor: colors.inkRaised, color: colors.line },
    }}
  >
    {sending ? (
      <Box component="span" sx={{ display: "inline-flex", alignItems: "center", gap: 1.25 }}>
        {sendingLabel}
        <Box component="span" aria-hidden sx={{ display: "inline-flex", gap: "4px" }}>
          {[0, 1, 2].map((index) => (
            <Box
              key={index}
              component="span"
              sx={{
                width: 6,
                height: 6,
                bgcolor: colors.yellow,
                animation: `${hop} 900ms ${motion.ease.inOut} ${index * 150}ms infinite`,
              }}
            />
          ))}
        </Box>
      </Box>
    ) : (
      label
    )}
  </Button>
);

export default SubmitButton;
