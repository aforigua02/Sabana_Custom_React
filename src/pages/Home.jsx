import { HeaderPrincipal } from "../components/HeaderPrincipal";
import { NavegacionHome } from "../components/navegacionHome";
import { BannerHome } from "../components/BannerHome";
import { Card } from "../components/Cards";
import { EventosBanner } from "../components/EventosBanner";
import { Footer } from "../components/Footer";
import { SubTitulos } from "../components/SubTitulos";
import { AutosSection } from "../components/AutosSection";
import { RepuestosSection } from "../components/RepuestosSection";


export const Home = () => {
	return (
		<>
			<HeaderPrincipal/>
			<NavegacionHome/>
			<main>
				<BannerHome/>
				<SubTitulos texto="AUTOS"/>
				<AutosSection/>
				<EventosBanner/>
				<SubTitulos texto="REPUESTOS"/>
				<RepuestosSection/>
			</main>
			<Footer/>
		</>
		
	);
};

