import DayProgramsPage from "../../components/DayProgramsPage";
import Day08Links from "../../links/Day08Links";
import { getDayById } from "../../data/daysData";

const Day08 = () => {
  const day = getDayById("day-08");
  return <DayProgramsPage day={day} LinksComponent={Day08Links} />;
};

export default Day08;
