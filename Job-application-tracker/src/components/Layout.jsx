import { NavLink, Outlet } from 'react-router-dom'
function Layout() {
    return (
        <>
            <header>
                <nav>
                    <NavLink end to='/' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Dashboard</NavLink>
                    <NavLink to='/add' className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>Add Application</NavLink>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </>
    )
}

export default Layout