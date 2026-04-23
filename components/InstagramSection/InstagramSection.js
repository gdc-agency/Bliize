import React, { useState } from "react";
import  {ModalContent}  from "../InstagramModal/InstagramModal";
import InImg1 from '/public/images/about/about-1/1.jpg';
import InImg2 from '/public/images/about/about-1/2.jpg';
import InImg3 from '/public/images/service/service-bg.jpg';
import InImg4 from '/public/images/about/about-1/1.jpg';
import InImg5 from '/public/images/about/about-1/2.jpg';
import InImg6 from '/public/images/service/service-bg.jpg';
import Image from "next/image";

const images = [InImg1, InImg2, InImg3, InImg4, InImg5, InImg6];

const InstagramSection = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);

    const openModal = (imgSrc) => {
        setSelectedImage(imgSrc);
        setIsOpen(true);
    };

    return (
        <section className="wpo-instagram-section section-padding pb-0">
            <h2 className="d-none">hidden content</h2>
            <div className="wraper">
                {images.map((img, index) => (
                    <div className="instagram-card" key={index} onClick={() => openModal(img)}>
                        <Image src={img} alt="" className="img img-responsive" />
                        <div className="popup-icon">
                            <i className="ti-plus"></i>
                        </div>
                    </div>
                ))}
            </div>

            {isOpen && (
                <ModalContent onClose={() => setIsOpen(false)}>
                    <Image src={selectedImage} alt="Instagram Preview" />
                </ModalContent>
            )}
        </section>
    );
};

export default InstagramSection;
