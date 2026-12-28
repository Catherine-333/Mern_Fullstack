import About from "./About";
import profilePhoto from "../../assets/profile-photo.jpeg";

const MyFirstApp = () => {
  return (
    <div className="space-y-4">
      <div className="rounded-lg bg-blue-500 p-5 text-white">
        <h1 className="text-xl font-bold">this is my app</h1>
      </div>
      <img
        src={profilePhoto}
        alt="Profile"
        className="mx-auto my-6 w-full max-w-sm rounded-lg object-cover shadow"
      />
      <About />
    </div>
  );
};

export default MyFirstApp;
