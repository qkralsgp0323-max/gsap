import { useGSAP } from "@gsap/react";
import { useRef } from "react"
import gsap from "gsap";
const Container = () => {
  //1. 전체를 감싸는 부모 컴네티어에 Ref 연결  
  const containerRef = useRef(null);
  //2. useGSAP을 이용해서 영역을 설정
  const { contextSafe } = useGSAP({scope:containerRef});
  //3. 클릭처리 되는 함수를 contextSafe로 감싸서 처리
  //Scope 자동 선택을 하고 자동 정리를 하기 위해서 사용
  const handleClick = contextSafe(()=>{
    gsap.to('.box-1',{
      x:"+=50",
      rotation: "+=30",
      backgroundColor: "green",
      repeat: 3,
      yoyo: true
    });
    gsap.to('.box-2',{x:500});
    gsap.from('.box-3',{
      x:1000,
      backgroundColor:'yellow'
    })
  });
  return (
    <div className="container" ref={containerRef}>
      <div className="box-1">BOX1</div>
      <div className="box-2">BOX2</div>
      <div className="box-3">BOX3</div>
      <button onClick={handleClick}>클릭</button>
    </div>
  )
}

export default Container