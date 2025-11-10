export const Footer = ()=>{
    return(
        <>
            <footer className="bg-black flex flex-col justify-between items-center">
                <div className="flex justify-between gap-20 mt-10">
                    <article className="flex gap-10">
                        <div className="flex items-center justify-center">
                            <img className="h-18" src="/image/SABANA_CUSTOM.png" alt=""/>
                        </div>
                        <div className="flex flex-col gap-5">
                            <a className="text-white w-6" href=""><img className="w-6" src="/icon/social.png" alt=""/></a>
                            <a className="text-white w-6" href=""><img className="w-6" src="/icon/facebook.png" alt=""/></a>
                            <a className="text-white w-6" href=""><img className="w-6" src="/icon/whatsapp.png" alt=""/></a>
                        </div>
                        </article>
                        <article className="flex justify-center items-center  gap-10">
                            <a className="text-white" href="">TIENDAS</a>
                            <a className="text-white" href="">EVENTOS</a>
                            <a className="text-white" href="">CONTÁCTANOS</a>
                        </article>
                        <article className="flex flex-col gap-2">
                            <p className="text-white">Suscríbete para recibir promociones</p>
                            <input className="bg-white w-full p-2 rounded-md h-8" type="email" placeholder="correo@gmail.com"/>
                    </article>
                </div>
                <div className="w-full text-white justify-center items-center flex my-6">
                    <p>© 2024 Mi Sitio Web. Todos los derechos reservados.</p>
                </div>
            </footer>
        </>
    )
}