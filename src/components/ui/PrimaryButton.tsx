import Button from "@mui/material/Button";

interface PrimaryButtonProps {
  text: string;
  onClick?: () => void;
  icon?: React.ReactNode;
  type?: "button" | "submit" | "reset";
}

export const PrimaryButton = ({
  text,
  onClick,
  icon,
  type = "button",
}: PrimaryButtonProps) => (
  <Button
    sx={{ margin: "8px" }}
    variant="contained"
    onClick={onClick}
    startIcon={icon}
    type={type}
  >
    {text}
  </Button>
);
