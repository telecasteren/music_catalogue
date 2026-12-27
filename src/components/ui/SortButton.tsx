import IconButton from "@mui/material/IconButton";
import { SwapVertIcon } from "./icons";

interface SortButtonProps {
  label: string;
  onClick: () => void;
}

export const SortButton = ({ label, onClick }: SortButtonProps) => (
  <IconButton
    aria-label={label}
    onClick={onClick}
    size="small"
    sx={{ color: "inherit" }}
  >
    <SwapVertIcon fontSize="small" />
  </IconButton>
);
