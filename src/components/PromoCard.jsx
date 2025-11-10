const Card = ({text,link,imageClass,image})=>(
    <article className="relative text-xl w-85 h-60 text-center border-2 border-gray-300/70 rounded-md shadow-xl/10 overflow-hidden ">
        <p className="absolute p-4 text-base font-bold text-start w-55">{text}</p>
        <a href="#" className="text-white"><p className="absolute bottom-25 left-4  w-22 h-7 items-center text-sm font-bold bg-black text-white border rounded-xl">{link}</p></a>
        <img className={imageClass} src={image} alt="Promo"/>
        <div>
            <div className="w-40 h-35 bg-red-600 clip-path-triangulo scale-170 translate-x-45 translate-y-2 -rotate-82 z-10"></div>
            <div className="w-screen h-35 bg-gray-400 clip-path-rectangulo"></div>
        </div>
    </article>
)

export const PromoCard = ()=>(
    <section className="flex h-96 w-full justify-center gap-20 items-center">
        <Card text="Financia hasta el 100% del producto que te guste" link="Ver más" imageClass="absolute w-55 left-27 z-10 top-35" image="/image/car-clipart-md.png" />
        <Card text="Recibe asesoramiento profesional en punto físico o remoto" link="Ver más" imageClass="absolute w-50 left-32 z-10 top-14" image="/image/asesor_taller.png" />
        <Card text="Repuestos 100% originales con marcas verificadas por nosotros" link="Ver más" imageClass="absolute w-60 left-23 z-10 top-35" image="/image/Repuestos.png" />
    </section>

)