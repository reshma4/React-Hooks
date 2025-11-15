//USESTATE HOOK
import React from "react";
import { useState } from "react";
function UseStateComponent() {
  // const [color, setColor] = useState("red");
  
  // return (
  //   <>
  //     <h1> My favorite color is {color}</h1>
  //     <button className = "btn btn-primary me-2" type="button" onClick = {() => setColor("blue")}>Blue</button>
  //     <button className = "btn btn-success me-2" type="button" onClick = {() => setColor("green")}>Green</button>
  //     <button className = "btn btn-warning me-2" type="button" onClick = {() => setColor("orange")}>Orange</button>
  //     <button className = "btn btn-secondary me-2" type="button" onClick = {() => setColor("grey")}>Grey</button>  
  //   </>
  // )
  const [employee, setEmployee] = useState ({
    name: "Reshma",
    age: 27,
    company: "xyz",
    location: "Sharjah"
  })
  const UpdateCompany = () => {
    setEmployee(prevEmployee => { return {...prevEmployee, company: "ABC"}})
  }
  return(
    <>
      <h1>I am {employee.name} having {employee.age} age.</h1>
      <h1>I am working in {employee.company} in {employee.location}</h1>
      <button type="button" onClick = {UpdateCompany}>Change Company</button>
    </>
  )
}
export default UseStateComponent