import { useState } from "react"

export default function Myname(){
    let [firstName,setfirstName] = useState("Ram")  //whem data is connected to UI you have to use state 
    const inputHandler = (e) =>{
        const {value} = e.target;
        setfirstName(value);
    }
    return(
        <div>
            <label>Enter first name</label>
            <br></br>
            <input type="text" name="firstName" value = {firstName} onChange={inputHandler}></input>
            <h2>My name is {firstName}</h2>
        </div>

    )
}