import { useState } from "react";
import FullName from "./fullName";
import Email from "./email";
import Gender from "./gender";
import Contact from "./contact";
import Resume from "./resume";
import Url from "./url";
import About from "./about";

const Form = () => {
  const [fullName, setFullName] = useState("");

  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [gender, setGender] = useState("male");
  const [lessons, setLessons] = useState({
    english: true,
    math: false,
    psysics: false,
  });
  const [file, setFile] = useState([]);
  const [url, setUrl] = useState("");
  const [about, setAbout] = useState("");

  const stringLesson = JSON.stringify(lessons).toString();
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `${fullName} ${email} ${contact} ${gender} ${stringLesson} ${file} ${url} ${about}`
    );
  };

  const handleLessonsCheck = (sub) => {
    setLessons((prev) => ({
      ...prev,
      [sub]: !prev[sub],
    }));
  };

  const handleReset = () => {
    setFullName("");

    setEmail("");
    setContact("");
    setGender("male");
    setLessons({
      english: true,
      math: false,
      psysics: false,
    });
    setFile([]);
    setUrl("");
    setAbout("");
  };

  return (
    <div className=" w-full bg-slate-200">
      <form action="#" method="get" className=" flex justify-center p-5">
        <div className=" p-4 flex flex-col justify-center items-left bg-white  w-[45%] rounded-xl">
          <h1 className=" text-center font-bold text-green-500 text-3xl">
            Form in React
          </h1>
          <label htmlFor="firstname">Full Name*</label>
          <FullName fullName={fullName} setFullName={setFullName} />

          <label htmlFor="email">Email*</label>
          <Email email={email} setEmail={setEmail} />

          <label htmlFor="contact">Contact*</label>
          <Contact contact={contact} setContact={setContact} />

          <label htmlFor="gender">Gender*</label>
          <Gender gender={gender} setGender={setGender} />

          <label htmlFor="lesson">Your Best lessons*</label>
          <div className="flex gap-5 my-1 ml-5">
            <input
              type="checkbox"
              name="lesson"
              checked={lessons.english === true}
              onChange={() => handleLessonsCheck("english")}
            />
            English
            <input
              type="checkbox"
              name="lesson"
              checked={lessons.math === true}
              onChange={() => handleLessonsCheck("math")}
            />
            Math
            <input
              type="checkbox"
              name="lesson"
              checked={lessons.psysics === true}
              onChange={() => handleLessonsCheck("psysics")}
            />
            Psysics
          </div>
          <label htmlFor="file">Upload Resume*</label>
          <Resume setFile={setFile} />
          <label htmlFor="url">Enter URL*</label>
          <Url url={url} setUrl={setUrl} />
          {/* <label>select your choice</label> */}
          <label htmlFor="about">About*</label>
          <About about={about} setAbout={setAbout} />

          <div className=" flex justify-center items-center gap-5">
            <button
              className=" bg-green-500 text-white px-5 py-1 rounded-md"
              type="button"
              onClick={() => handleReset()}
            >
              Reset
            </button>
            <button
              className=" bg-green-500 text-white px-5 py-1 rounded-md"
              type="button"
              onClick={(e) => handleSubmit(e)}
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Form;
