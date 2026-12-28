import DayProgramsPage from "../../components/DayProgramsPage";
import Day07Links from "../../links/Day07Links";
import { getDayById } from "../../data/daysData";

const Day07 = () => {
  const day = getDayById("day-07");
  return <DayProgramsPage day={day} LinksComponent={Day07Links} />;
};

export default Day07;
