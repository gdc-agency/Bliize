import React from "react";
import VideoModal from "../ModalVideo/VideoModal";
import Link from 'next/link';
import CountUp from 'react-countup';
import abImg from '/public/images/about/about-1/1.jpg';
import abImg2 from '/public/images/about/about-1/2.jpg';
import RollingText from "../RollingText/RollingText";
import Image from "next/image";

const About = (props) => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }


    return (
        <section id="about" className={"" + props.hclass}>
            <div className="about-wrap">
                <div className="content">
                    <h2 className="scroll-text-animation" data-animation="fade_from_right">About Bliize</h2>
                    <p className="fade_bottom">Blaze is a trailblazing architecture agency renowned for its innovative
                        approach to design, where
                        creativity meets functionality. From futuristic skyscrapers to timeless cultural landmarks, We
                        specializes in crafting spaces that inspire and endure. Blaze pushes boundaries, transforming
                        bold concepts into architectural masterpieces. Every project reflects a commitment to
                        eco-conscious practices and sustainable solutions. Blaze believes architecture is personal.</p>
                    <div className="about-btn ">
                        <Link onClick={ClickHandler} href="/about" className="theme-btn">
                            <RollingText text={'Discover More'}/>
                        </Link>
                        <div className="video-wrap">
                            <div className="video-holder">
                                <VideoModal />
                            </div>
                            <span>Watch Videos</span>
                        </div>
                    </div>
                    <div className="about-funfact fade_bottom">
                        <h3><span><CountUp end={23} enableScrollSpy /></span><span className="icon">+</span></h3>

                        <h4>Years Of <br />
                            Experience</h4>
                    </div>
                </div>
            </div>
            <div className="image">
                <div className="image-1  poort-in-right">
                    <Image src={abImg} alt="" />
                </div>
                <div className="image-2 poort-in-right">
                    <Image src={abImg2} alt="" />
                </div>
            </div>
        </section>
    )
}

export default About;
