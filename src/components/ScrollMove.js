import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// 1. 필수 : 플러그인 등록 꼭! 해야함
// 스크롤 트리거를 사용하려면 하단의 두 줄을 꼭!!! 추가
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const ScrollMove = ()=>{
    const boxRef = useRef(null);
    // 2. 애니메이션 설정
    useGSAP(()=>{
        // 3. 스크롤 트리거 설정
        gsap.to(boxRef.current,{
            // 이게 있어야 움직임
            x:500,
            height: '200px',
            backgroundColor: 'blue',
            // 시작단어가 소문자여야함
            scrollTrigger:{
                trigger: boxRef.current, //감시 대상을 지정
                start : "top 80%", //애니메이션 시작점이 top 5-%에 닿으면
                end : "top: 20%", //끝점 
                toggleActions: "play none none none",
                scrub: 1, 
                markers:true
            }
        });
    });
    return (
        <div className="ScrollMove">
            <div ref={boxRef}>BOX1</div>
        </div>
    )
}

export default ScrollMove