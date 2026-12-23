import "./App.css";
import Header from "./header";
import StudentCard from "./StudentCard";
import SearchBar from "./SearchBar";
import { useState } from "react";
import StudentList from "./StudentList";

function App() {
  const [search, setSearch] = useState("");
  const [students, setStudents] = useState([
    {
      name: "Abebe Kebede",
      email: "abebe@gmail.com",
      course: "web development",
      id: "ugr21",
      image:
        "https://api.iconify.design/mdi/account-circle.svg?color=%23666666",
    },
    {
      name: "Hana Bekele",
      email: "hana@gmail.com",
      course: "blockchain",
      id: "ugr77",
      image: "https://api.iconify.design/mdi/face-woman.svg?color=%23666666",
    },
    {
      name: "Dawit Alemu",
      email: "dawit@gmail.com",
      course: "Cyber Security",
      id: "ugr69",
      image:
        "https://api.iconify.design/mdi/account-circle.svg?color=%23666666",
    },
    {
      name: "dagmawit tamrat",
      email: "dagmawittamrat@gmail.com",
      course: "web development",
      id: "ugr67",
      image: "https://api.iconify.design/mdi/face-woman.svg?color=%23666666",
    },
  ]);
  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.course.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div>
      <Header title="Bootcamp Student Directory" />
      <SearchBar search={search} setSearch={setSearch} />

      <h1>Welcome to Bootcamp Directory</h1>
      <p>Find and explore bootcamp students</p>
      <StudentList students={filteredStudents} />
    </div>
  );
}

export default App;
