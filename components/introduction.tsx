import Image from "next/image"; 
import { TypeAnimation } from 'react-type-animation'; 
 
const Introduction = () => { 
    return ( 
        <div className="z-20 w-full bg-darkBg/60"> 
            <div className="z-20 grid items-center h-full p-6 py-20 md:py-0 md:grid-cols-2"> 
                
                {/* Imagen alineada un poco más a la derecha */}
                <div className="flex justify-end">
                    <Image 
                        src="/home-4.png" 
                        priority 
                        width="380" 
                        height="800" 
                        alt="Avatar" 
                    /> 
                </div>
                
                <div className="flex flex-col justify-center max-w-md"> 
                    <h1 className="mb-5 text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-10">
                        De la idea a la accion, <br /> 
                        <TypeAnimation 
                            sequence={[
                                'Programando con pasion',
                                1000,
                            ]}
                            wrapper="span"
                            speed={50}
                            repeat={Infinity}
                            className="font-bold text-secondary"
                        />
                    </h1>

                    <p className="mx-auto mb-2 text-xl md:text-xl md:mx-0 md:mb-8">
                      Como desarrolladora frontend y creadora de contenido, transformo ideas en interfaces atractivas y accesibles, uniendo diseño y funcionalidad para generar experiencias digitales memorables.
                    </p>
                </div>
            </div>
        </div>
    );
}
 
export default Introduction;

