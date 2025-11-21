import { useState } from 'react';
function Counter(){
    let [counter, setCounter] = useState(0)
    
       function inc(){
         setCounter(++counter)
         console.log(counter);
        
       }
    
       function dec(){
         setCounter(--counter)
         console.log(counter);
        
       }
    return(
        <div>
        <h2>Counter Example</h2>
         <hr></hr>
        <button onClick={inc}>+</button>
        {counter}

        <button onClick={dec}>-</button> 
        </div>

    )
}

export default Counter;
