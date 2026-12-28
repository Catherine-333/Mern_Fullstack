import ProgramLinksGrid from "../components/ProgramLinksGrid";
import { getDayById } from "../data/daysData";

const Day02Links = () => {
  const day = getDayById("day-02");
  return <ProgramLinksGrid programs={day.programs} />;
};

export default Day02Links;
