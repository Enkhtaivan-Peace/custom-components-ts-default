import React from 'react'
import { useRoutes } from 'react-router-dom'
import { OrderedListPage, HomePage } from 'pages/_index'
const AllRoutes = () => {
    const routes = [
        {
            path: '/orderedList',
            element: <OrderedListPage />,
        },
        {
            path: '/',
            element: <HomePage />,
        }
    ]
    const mainRouters = useRoutes(routes)
    return <>{mainRouters}</>
}

export default AllRoutes
