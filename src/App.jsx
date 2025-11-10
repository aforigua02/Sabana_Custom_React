import { BannerHome } from "./components/BannerHome";
import { Card } from "./components/Cards";
import { HeaderPrincipal } from "./components/HeaderPrincipal";
import { NavegacionHome } from "./components/navegacionHome";
import { MyRoutes } from "./routers/router";
function App(){
  return (
    <>
      {/* <>
        <HeaderPrincipal/>
      </>
      <>
        <NavegacionHome/>
      </>
      <main>
        <BannerHome/>
        <Card/>
      </main> */}
      <MyRoutes/>
    </>
  )
}

export default App;