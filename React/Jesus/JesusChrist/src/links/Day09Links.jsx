import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day09Links = () => {
  const day = getDayById("day-09");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day09Links;
