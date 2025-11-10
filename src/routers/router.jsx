import { BrowserRouter, Route, Routes } from "react-router-dom";
import {Home} from "../pages/Home";
import {Tienda} from "../pages/Tienda";

export const MyRoutes =()=>(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/tienda" element={<Tienda/>}/>
        </Routes>
    </BrowserRouter>
)