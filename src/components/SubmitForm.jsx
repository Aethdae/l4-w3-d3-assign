import React, { useState } from "react";
import { buttonClasses, textInputClasses } from "../htmlClasses";

export default function SubmitForm({ getUsers }) {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");

  async function onFormSubmit(e) {
    e.preventDefault();
    try {
      const member = { name, position };

      //backend adds default position if an incorrect ones exist, would likely set a enum/dropdown
      if (
        member.position.toLowerCase() != "lead" &&
        member.position.toLowerCase() != "associate"
      ) {
        delete member.position;
      }

      console.log(JSON.stringify(member));
      const res = await fetch("http://127.0.0.1:5000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(member),
      });
      const data = await res.json();
      console.log(data);
    } catch (error) {
      console.error(error);
    }
    getUsers();
  }
  return (
    <form
      className="flex flex-col items-center gap-2"
      onSubmit={(e) => {
        onFormSubmit(e);
      }}
    >
      <label className="flex gap-2">
        Name
        <input
          className={textInputClasses.join(" ")}
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          name="name"
          id="name"
        />
      </label>
      <label className="flex gap-2">
        Position
        <input
          className={textInputClasses.join(" ")}
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          type="text"
          name="position"
          id="position"
        />
      </label>
      <button className={buttonClasses.join(" ")}>Submit</button>
    </form>
  );
}
