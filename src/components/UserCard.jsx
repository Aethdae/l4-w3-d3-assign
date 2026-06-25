import React from "react";
import {
  cardClasses,
  mediumHeaderClasses,
  cardTextClasses,
} from "../htmlClasses";

export default function UserCard({ user }) {
  return (
    <div className={cardClasses.join(" ")}>
      <h2 className={mediumHeaderClasses.join(" ")}>Employee</h2>
      <p className={cardTextClasses.join(" ")}>Name: {user.name}</p>
      <p className={cardTextClasses.join(" ")}>Position: {user.position}</p>
    </div>
  );
}
