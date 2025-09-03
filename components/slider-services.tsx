"use client"

import { serviceData } from '@/data';

const ServicesList = () => {
    return (
        <div className="flex flex-col gap-3 w-full max-w-sm mx-auto p-3">
            {serviceData.map((item, index) => {
                // Colores sólidos vivos
                const cardColors = [
                    "bg-pink-600",
                    "bg-cyan-500", 
                    "bg-green-500",
                    "bg-yellow-400",
                    "bg-red-500",
                    "bg-purple-600",
                ];

                return (
                    <div
                        key={index}
                        className={`flex flex-col px-3 py-3 rounded-md shadow-sm text-white text-center ${cardColors[index % cardColors.length]}`}
                    >
                        {/* Título */}
                        <h3 className="mb-1 text-base font-semibold">{item.title}</h3>

                        {/* Descripción */}
                        <p className="text-xs leading-tight">{item.description}</p>
                    </div>
                )
            })}
        </div>
    );
}

export default ServicesList;