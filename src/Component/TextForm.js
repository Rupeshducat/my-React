import React,{useState} from 'react'


export default function TextForm(props) {
    const handleUpClick=()=>{
// console.log("uppercase was clicked")
   let newText=Text.toUpperCase();
   SetText(newText);
    }
     const handledwClick=()=>{
// console.log("uppercase was clicked")
   let newText=Text.toLowerCase();
   SetText(newText);
    }
    
    const handleonChange=(event)=>{
        // console.log("onchange")
        SetText(event.target.value)
    }
    const[Text,SetText]=useState("")
  return (
    <div>
        
<div class="mb-3">
    <h1>{props.Heading}</h1>
  
  <textarea class="form-control" id="myBox" rows="3" value={Text} onChange={handleonChange}></textarea>
</div>
<button className='btn btn-primary mx-1' onClick={handleUpClick}>Conver UpperCase</button>
<button className='btn btn-primary mx-1' onClick={handledwClick}>Conver LowerCase</button>
    </div>
  )
}
