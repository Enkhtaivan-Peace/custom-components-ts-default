import React from 'react'
import { Content } from './layoutStyle'
import Header from './Header'
import Menu from './Menu'
interface ILayout {
	children?: React.ReactNode
}
const Layout: React.FC<ILayout> = ({ children, }) => (
    <div>
        <Header />
        <Menu />
        <Content>{children}</Content>
    </div>
)

export default Layout
