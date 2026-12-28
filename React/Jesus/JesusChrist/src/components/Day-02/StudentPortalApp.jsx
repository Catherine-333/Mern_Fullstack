import Welcome from "./Welcome";
import Footer from "./Footer";
import Navbar from "./Nabvar";
import Studentprofile from "./Studentprofile";

const StudentPortalApp = () => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <Welcome />
      <Navbar />
      <Studentprofile />
      <Footer />
    </div>
  );
};

export default StudentPortalApp;
