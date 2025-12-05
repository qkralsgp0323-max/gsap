import { useGSAP } from "@gsap/react";
import { useRef } from "react"
import gsap from "gsap";

const ScrollBase = () => {
  const containerRef = useRef(null);
  useGSAP(()=>{
    const tl = gsap.timeline({
      defaults: {duration:2, ease:"bounce.out"}
    });
    tl.from(".box1",{width:'0'}) //첫번째 실행
      .from(".box2",{width:'0'},"+=0.5")
      // -=0.5 : box1이 끝나기 0.5초 전에 시작해라 , + : box1이 끝나고 0.5초 후에 시작해라
      .from(".box3",{width:'0'},"<"); // < : dox2랑 같이 시작해라
      //순차적으로 진행되기 때문에 딜레이 값을 계산해서 넣을 필요가 없음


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