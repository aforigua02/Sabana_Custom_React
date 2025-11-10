export const Card = ()=>{
    return(
        <article className="flex p-5 cursor-pointer" id="cardsPrincipal">
            <figue className="relative rounded-md p-2 w-auto shadow-xl/20 shadow-gray-500/60 border-2 border-gray-500/20 transform transition duration-300 hover:scale-105">
                <span className="absolute top-5 right-5 p-1 text-white font-bold bg-red-500 rounded-sm">
                    -%10
                </span>
                <img className="bg-cover bg-center w-60 rounded-md" src="/image/Imagen-carta.jpg"></img>
                <figcaption className="flex flex-col gap-1">
                    <h4 class="text-sm font-bold text-gray-600 pt-2">Honda Civic EF Coupe</h4>
                    <span class="text-2xl font-bold">$24.000.000</span>
                    <p>1993 | <span>320.000km</span></p>
                </figcaption>
            </figue>
        </article>
    )
}