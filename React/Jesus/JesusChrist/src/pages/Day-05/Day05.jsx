import DayProgramsPage from "../../components/DayProgramsPage";
import Day05Links from "../../links/Day05Links";
import { getDayById } from "../../data/daysData";

const Day05 = () => {
  const day = getDayById("day-05");
  return <DayProgramsPage day={day} LinksComponent={Day05Links} />;
};

export default Day05;
