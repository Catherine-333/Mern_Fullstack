import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day07Links = () => {
  const day = getDayById("day-07");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day07Links;
