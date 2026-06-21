import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import Code from './code';

function App() {
const [customers,setcustomers] = useState([
  {name:"asmaa",age:"33"},
  {name:"hanaa",age:"30"}
]) 

  return (
    <>
    {
      customers.map(function(customer){
      return <Code name={customer.name} age={customer.age} st="active"/>

      })
    }
    
    
    </>
    
  );
}

export default App;
