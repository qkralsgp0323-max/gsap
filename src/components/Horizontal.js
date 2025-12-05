import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Horizontal = () => {
    // 1. VIEW 영역의 wrap
    const wrapRef = useRef(null);
    // 2. 실제 왼쪽으로 이동되는 내부 항목
    const listRef = useRef(null);
    // 스크롤 애니메이션
    useGSAP(()=>{
        //list의 가로 넓이 가져오기
        const scrollWidth = listRef.current.scrollWidth;
        const clientWidth = window.innerWidth;
        const moveX = -(scrollWidth-clientWidth);
        // wrap이 고정이 되고, list가 왼쪽으로 이동
        gsap.to(listRef.current, {
            x : moveX,
            ease: "none",
            scrollTrigger: {
                trigger: wrapRef.current,
                start: "top top", //wrap의 맨 위가 화면의 맨 위에 닿으면
                end: `+=${scrollWidth}`,
                pin: true ,
                scrub: 1,
                invalidateOnRefresh: true,
                markers: true
            }
        });
    },{scope:wrapRef});
    return (
        <div className="main">
            <div className="sec01">Section-01</div>
            <div className="wrap" ref={wrapRef}>
                <div className="wrap-list" ref={listRef}>
                    <div className="sec02">Section-02</div>
                    <div className="sec03">Section-03</div>
                    <div className="sec04">Section-04</div>
                    <div className="sec05">Section-05</div>
                </div>
            </div>
            <div style={{height:'100vh'}}></div>
            <div className="sec06">Section-06</div>
        </div>
    )
}

export default Horizontal