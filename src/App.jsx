import './App.css'
import ToDo from "./Todo";

function App() {


  return (
    <>
     
      <h1>React Core Concepts </h1>
      <ToDo task="Learn React" isDone={true}></ToDo>
      <ToDo task="Revise JS" isDone={false}></ToDo>
      <ToDo task="Take a shower" isDone={false}></ToDo>



      {/* <Student></Student>
      <Student></Student>
      <Petson></Petson>
      <Player name='tamim' runs='5000'></Player> */}

    </>
  )
}

function Player({name, runs}){
  return (
    <div className='student'>
      <h3>Name:{name} </h3>
      <p>Runs:{runs} </p>
    </div>
    
  )
}

// const {name, tech} = {name: 'Mozumder', tech: 'JS'}



function Student (){
  return (
    <div className="student">
      <p>Name: </p>
      <p>Dept: </p>
    </div>
  );
}

function Petson(){
  const age = 17;
  const name = 'Jolil';

  const personStyle = {
     color: 'red',
     textAlign: 'right'
  }

  return (
    <p style={personStyle}>I am a person: {name} {age} </p>
  )
}


export default App
