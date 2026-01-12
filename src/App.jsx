import React from 'react'
import FirstComp from './PropsComponets/FirstComp';
import SecondComp from './PropsComponets/SecondComp';
import ThirdComp from './PropsComponets/ThirdComp';
import FourthComp from './PropsComponets/FourthComp';
import PropsDestructure from './PropsComponets/PropsDestructure';
import './App.css';

const user = {
    name: "Rakesh",
    age: 24,
    course: "JavaScript",
    enrolled: true
}

const myCar = {
    brand: "Ford",
    model: "Mustang",
    year: 1969,
    color: "red"
};

function App() {
  return (
    <div className="Container">
      <h1>JavaScript Course Enrolled Names List</h1> 
      <FirstComp name={user.name}/> 
      <SecondComp name={user.age}/>
      <ThirdComp name={user.course}/>
      <FourthComp name={user.enrolled}/>
      <PropsDestructure myCar = {myCar}/>
    </div>
  )
}

export default App
