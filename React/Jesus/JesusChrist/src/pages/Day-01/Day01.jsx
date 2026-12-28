import DayProgramsPage from "../../components/DayProgramsPage";
import Day01Links from "../../links/Day01Links";
import { getDayById } from "../../data/daysData";

const Day01 = () => {
  const day = getDayById("day-01");
  return <DayProgramsPage day={day} LinksComponent={Day01Links} />;
};

export default Day01;
