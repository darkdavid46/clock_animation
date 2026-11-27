import Image from "next/image";
import type { Ref } from "react";

type CardProps = {
    id: string;
    frontSrc: string;
    frontAlt: string;
    backText: string;
}

const Card = ({ id, frontSrc, frontAlt, backText, ref }: CardProps & 
    { ref: Ref<HTMLDivElement>}
) => {
    return(
        <div className="card" id={id} ref={ref}>
            <div className="card-wrapper">
                <div className="flip-card-inner">
                    <div className="flip-card-front">
                        <Image 
                            priority
                            src={frontSrc}
                            width={500}
                            height={500}
                            alt={frontAlt}
                        />
                    </div>
                    <div className="flip-card-back">
                        <p>{backText}</p>
                    </div>
                </div>
            </div>
        </div>
    )
};

export default Card;