import { Card } from "./Cards";

export const RepuestosSection = () => {
    return (
        <section className="w-full my-10 bg-white">
            <h3 className="text-3xl font-bold p-5 ">NUEVOS</h3>
            <div className="flex flex-row flex-wrap overflow-hidden justify-center">
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
                <Card/>
            </div>
        </section>
    );
};
