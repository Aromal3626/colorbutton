import React, {useState} from 'react'

const Background = () => {

  const [divStyle,setDivStyle] = useState({height:'100vh', backgroundColor:''})
    

    const changeColor = (btnColor)=>{
        
        setDivStyle({height:'100vh', backgroundColor:btnColor})
       
        
    }
  return (
    <div style={divStyle} className='d-flex justify-content-center align-items-center'>

        <button onClick={()=>changeColor('red')} style={{backgroundColor: "white",color: "black",border: "2px solid black",padding: "10px 20px",borderRadius: "8px",}} className='btn btn-danger mx-3'>Red</button>

        <button onClick={()=>changeColor('green')} style={{backgroundColor: "white",color: "black",border: "2px solid black",padding: "10px 20px",borderRadius: "8px",}} className='btn btn-success'>Green</button>

        <button onClick={()=>changeColor('yellow')} style={{backgroundColor: "white",color: "black",border: "2px solid black",padding: "10px 20px",borderRadius: "8px",}} className='btn btn-warning mx-3'>Yellow</button>

        <button onClick={()=>changeColor('blue')} style={{backgroundColor: "white",color: "black",border: "2px solid black",padding: "10px 20px",borderRadius: "8px",}} className='btn btn-primary mx-3'>Blue</button>
    </div>
  )
}

export default Background