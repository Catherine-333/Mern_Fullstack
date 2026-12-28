import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day01Links = () => {
  const day = getDayById("day-01");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day01Links;
