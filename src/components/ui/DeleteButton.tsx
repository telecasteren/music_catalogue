import IconButton from "@mui/material/IconButton";
import { DeleteIcon } from "./icons";

interface DeleteButtonProps {
  label: string;
  onClick: () => void;
}

export const DeleteButton = ({ label, onClick }: DeleteButtonProps) => (
  <IconButton
    aria-label={label}
    onClick={onClick}
    size="small"
    sx={{
      color: "var(--text-secondary)",
      "&:hover": { color: "var(--text-primary)" },
    }}
  >
    <DeleteIcon />
  </IconButton>
);
