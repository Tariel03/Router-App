import {createBrowserRouter,  Route, createRoutesFromElements} from "react-router-dom"
import About from "./pages/About";
import Home from "./pages/Home";
import {RouterProvider} from "react-router";
import RootLayout from "./layouts/RootLayout";
import HelpLayout from "./layouts/HelpLayout";
import FAQ from "./pages/help/FAQ";
import Contact, {contactAction} from "./pages/help/Contact";
import Error404 from "./pages/error/404";
import CareerLayout from "./layouts/CareerLayout";
import Careers from "./pages/careers/Careers";
import {careersLoader} from "./pages/careers/Careers";
import CareerDetails, {careerDetailsLoader} from "./pages/careers/CareerDetails";
import CareersError from "./pages/careers/CareersError";
export default function App() {
    const router = createBrowserRouter(
        createRoutesFromElements(
        <Route element={<RootLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="about" element={<About/>} />
            <Route path="help" element={<HelpLayout/>} >
                <Route path = "faq" element={<FAQ/>}/>
                <Route path = "contact" element={<Contact/>} action={contactAction} />
            </Route>
            <Route path='career' element={<CareerLayout/>} errorElement={<CareersError />} >
                <Route index element={<Careers/>} loader={careersLoader}/>
                <Route path=":id" element={<CareerDetails />} loader={careerDetailsLoader}></Route>
            </Route>

            <Route path="*" element={<Error404 />} />
        </Route>
    ));
  return (
        <RouterProvider router={router}>

        </RouterProvider>
  );
}

