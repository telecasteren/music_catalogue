import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

interface YearPickerProps {
  value: dayjs.Dayjs | null;
  onChange: (date: dayjs.Dayjs | null) => void;
}

export const YearPicker = ({ value, onChange }: YearPickerProps) => (
  <DatePicker
    label="Release Year"
    views={["year"]}
    value={value}
    onChange={onChange}
    minDate={dayjs("1800")}
    maxDate={dayjs()}
  />
);
