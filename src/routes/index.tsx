export * from "./pathnames";
import { Suspense,lazy } from "react";
import { Loader } from "@/modules/core/icons/loader";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Pathnames } from "./pathnames";
import HomeLayout from "@/layout/home.layout";

const Home = lazy(() => import("@/screens/home"));
const NotFoundPage = lazy(() => import("@/modules/core/context/404"));



export const AppRouter = () => {
  return (
    <Suspense
      fallback={
        <div className="h-screen w-full grid place-content-center">
          <Loader />
        </div>
      }
    >
      <BrowserRouter>
        <Routes>
          
          <Route element={<HomeLayout validate={false}/>} >
            <Route path={Pathnames.global.home} element={<Home />} />
           
          </Route>
         
          <Route path="*" element={<NotFoundPage />} />
          
          {/* <Route
            element={
              <AdminLayout
                rolesAllowed={[
                 "ADMIN","USER"
                ]}
                redirect={Pathnames.auth.logIn}
                validate
              />
            }
          >
            <Route path={Pathnames.user.profile} element={<Profile />} />
           
          </Route> */}
          
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
};