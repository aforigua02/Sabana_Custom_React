export const BannerHome = ()=>{
    return(
        <section className="relative h-142 bg-[url('/image/fondo-home.jpg')] bg-cover bg-center flex items-center justify-center">
            <div className="absolute inset-0 bg-linear-to-r from-black/20 to-black/50"></div>
                <div className="relative flex h-full w-full flex-col items-center justify-end pb-8 gap-3">
                    <a href="#cardsPrincipal"><h1 className="text-2xl font-bold text-red-600 border rounded-xl p-2 ">CONOCE NUESTRO GARAJE</h1></a>
                    <h4 className="text-sm text-white">IMPORTAMOS LA CULTURA JDM A COLOMBIA</h4>
                </div>
        </section>
    )
}