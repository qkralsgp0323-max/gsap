import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

const MoveGsap = () => {
  const boxRef = useRef(null);
  const moveRef = useRef(null);
  const handleClick = ()=>{
    gsap.to(boxRef.current, {x:300} );
    gsap.to(moveRef.current, {x:500} );
  }
  return (
    <div className="move">
      <div className="box-1" ref={boxRef}></div>  
      <div className="box-2" ref={moveRef}></div>
      <button onClick={handleClick}>클릭!</button>    
    </div>
  )
}

export default MoveGsap