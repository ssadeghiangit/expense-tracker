import { Outlet, NavLink } from "react-router-dom";
import './MainLayout.css'
import logo from '../../assets/Icons/Jibetologo.svg'

function MainLayout() {
    return (
        <div className="app-layout">
            <header className="app-header">
                <div className="brand">
                    <img className='app-logo' src={logo} alt="لوگوی جیب‌تو" />
                    <span className="brand-name">جیب‌تو</span>

                </div>

                <nav>
                    <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active-link' : ''

                    }>
                        داشبورد
                    </NavLink>
                    <NavLink to="/expenses" className={({ isActive }) => isActive ? 'active-link' : ''

                    }>
                        لیست هزینه‌ها
                    </NavLink>

                </nav>

            </header>

            <main className="app-content">

                <Outlet />

            </main>
        </div>
    )
}
export default MainLayout