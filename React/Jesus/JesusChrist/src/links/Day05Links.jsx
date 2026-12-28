import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day05Links = () => {
  const day = getDayById("day-05");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day05Links;
