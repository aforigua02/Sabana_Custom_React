import React from "react";
import { HeaderPrincipal } from "../components/HeaderPrincipal";
import { NavegacionHome } from "../components/navegacionHome";
import { BannerTienda } from "../components/BannerTienda";
import { Footer } from "../components/Footer";
import { ServiCard } from "../components/ServiCard";
import { Card } from "../components/Cards";
import { PromoCard } from "../components/PromoCard";
import { AutosSection } from "../components/AutosSection";

export const Tienda = () => {
	return (
		<>
			<HeaderPrincipal/>	
			<NavegacionHome/>
			<main>
				<BannerTienda/>
				<ServiCard/>
				<AutosSection/>
				<PromoCard/>
			</main>
			<>
				<Footer/>
			</>
		</>
	);
};

