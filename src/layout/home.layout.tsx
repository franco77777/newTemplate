


import { ProtectedRoute } from "@/modules/core/context/protectedRoute";


import  {Pathnames}  from "@/routes/pathnames";

import { Link, Outlet } from "react-router-dom";

const Common = () => {
  return (
    <>
      {/* <Header /> */}
      <div className="min-h-[80dvh] flex relative w-full overflow-x-hidden">
        {/* <AdminSidebar /> */}
        <div className="my-8 px-4 w-full h-auto relative">
          <Outlet />
        </div>
      </div>
      {/* <Footer /> */}
    </>
  );
};

export default function HomeLayout(
  {
    rolesAllowed,
    redirect,
    validate,
  }: { rolesAllowed?: string[]; redirect?: string; validate?: boolean } = {
    redirect: Pathnames.global.home,
    validate: true,
  }
) {
  if (validate === false) {
    return <Common />;
  }

  if (validate && rolesAllowed) {
    return (
      <ProtectedRoute redirect={redirect} rolesAllowed={rolesAllowed}>
        <Common />
      </ProtectedRoute>
    );
  }

  return (
    <>
      {/* <Header /> */}
      <div
        
        className="min-h-[80dvh] my-4 px-4 sm:px-6 lg:px-8 text-center grid place-content-center"
      >
        <div className="flex flex-col gap-2">
          <p>No tiene permisos para acceder a la ruta.</p>
          <Link   to={redirect ? redirect : Pathnames.global.home}>
            iniciar sesión
          </Link>
        </div>
      </div>
      {/* <Footer /> */}
    </>
  );
}
