import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day04Links = () => {
  const day = getDayById("day-04");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day04Links;
