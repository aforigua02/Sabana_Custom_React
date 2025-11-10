export const HeaderPrincipal = ()=>{
    return(
        <header className="flex w-full h-auto bg-black items-center justify-between p-6 text-white">
            <a href="/index.html">
                <img className="h-12" src="/image/SABANA_CUSTOM.png" alt="Logo de Sabana"/>
            </a>
            <nav className="text-white flex items-center justify-between gap-5">
                <ul className="flex gap-5">
                    <a href="/tienda"><li>TIENDA</li></a>
                    <a href="src/pages/eventos.html"><li>EVENTOS</li></a>
                    <a href="src/pages/contacto.html"><li>CONTÁCTANOS</li></a>
                </ul>
                <a href="/login">
                    <img className="h-10" src="/icon/avatar.png" alt="icono "/>
                </a>
            </nav>
        </header>
    )
}