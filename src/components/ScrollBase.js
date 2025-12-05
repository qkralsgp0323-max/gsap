import { useGSAP } from "@gsap/react";
import { useRef } from "react"
import gsap from "gsap";

const ScrollBase = () => {
  const containerRef = useRef(null);
  useGSAP(()=>{

  },{scope:containerRef});
  return (
    <div className="scroll-base" ref={containerRef}>
      <div className="box1">1</div>
      <div className="box2">2</div>
      <div className="box3">3</div>
    </div>
  )
}

export default ScrollBase