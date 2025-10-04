
import { Loader } from '@/modules/core/icons/loader'


import type { PropsWithChildren } from 'react'
import AccessDenied from '@/modules/core/modals/accessDenied'

type ProtectedRouteProps = PropsWithChildren & {
  redirect?: string
  rolesAllowed?: string[]
}

export const ProtectedRoute = ({ children, rolesAllowed }: ProtectedRouteProps) => {
  //const { session, isLoading, status } = useSession()

//   if (isLoading || status === $SessionStatus.LOADING)
//     return (
//       <div className="w-screen h-screen grid place-items-center">
//         <Loader />
//       </div>
//     )

//   if (!session || !rolesAllowed?.includes(session?.role)) {
//     return <AccessDenied />
//   }


  return children
}
