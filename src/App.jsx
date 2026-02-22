import './App.css'

function App() {


  return (
    <>
     
      <h1>React Core Concepts </h1>
      <Student></Student>
      <Student></Student>
      <Petson></Petson>

    </>
  )
}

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
