import { PrimaryButton } from "./PrimaryButton";
import { AddIcon } from "./icons";

export const SeeMoreButton = ({ onClick }: { onClick: () => void }) => (
  <PrimaryButton text="See more" icon={<AddIcon />} onClick={onClick} />
);
