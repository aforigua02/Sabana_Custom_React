export const SubTitulos = ({texto})=>{
    return(
        <>
            <section class="w-full mt-10 px-8">
                <h2 className="text-4xl font-bold border-b-4 border-red-400">
                    {texto}
                </h2>
            </section>
        </>
    )
}