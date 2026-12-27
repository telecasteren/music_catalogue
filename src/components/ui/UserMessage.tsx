import Alert from "@mui/material/Alert";
import { CheckIcon, ErrorOutlineIcon } from "./icons";
import type { FlashMessage } from "../../hooks/useFlashMessage";

export const UserMessage = ({ text, isSuccess }: FlashMessage) => (
  <Alert
    variant="outlined"
    severity={isSuccess ? "success" : "error"}
    icon={
      isSuccess ? (
        <CheckIcon fontSize="inherit" />
      ) : (
        <ErrorOutlineIcon fontSize="inherit" />
      )
    }
    sx={{
      width: "fit-content",
      margin: "20px auto",
      bgcolor: isSuccess ? "var(--success-bg)" : "var(--error-bg)",
      color: isSuccess ? undefined : "var(--error-text)",
    }}
  >
    {text}
  </Alert>
);
