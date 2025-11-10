export const EventosBanner = () => {
    return (
        <>
            <section className="w-full h-70 bg-[url('/image/fondo_eventos.jpg')] bg-cover bg-center flex items-center justify-center mb-10">
                <div className="relative flex w-full h-full items-start justify-center pl-8 gap-3 text-white flex-col py-20">
                    <h2 className="text-8xl font-bold text-white-600 p-2 ">JDM FEST</h2>
                    <h3 className="text-xl">Acompañanos desde el 15 de Octubre al 30 de Octubre</h3>
                    <p className="text-base">Faltan 12 días, que esperas para inscribirte</p>
                    <a href="#" className="bg-red-600 p-2 font-bold border border-red-600 rounded-xl cursor-pointer">Quisiera asistir</a>
                </div>
            </section>
        </>
    )
}