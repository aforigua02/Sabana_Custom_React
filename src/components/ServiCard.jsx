const Card = ({text, highlight}) => (
    <article className="flex text-2xl w-100 h-32 m-10 items-center justify-center text-center bg-white border-2 border-gray-300/70 p-20 rounded-md shadow-xl/10">
        <p>{text}<span className="font-bold">{highlight}</span></p>
    </article>
);

export const ServiCard = () => (
    <section className="flex h-60 w-full justify-center items-center gap-10 my-10">
        <Card text="COMPRA Y VENDE " highlight="MUY RAPIDO"/>
        <Card text="ENVÍOS A TODO EL " highlight="PAIS"/>
    </section>
);
