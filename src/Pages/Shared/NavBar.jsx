import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../provider/AuthProvider';
import { FaBeer, FaShoppingCart } from 'react-icons/fa';
import useCard from '../../Hooks/useCard';
import useAdmin from '../../Hooks/useAdmin';

const NavBar = () => {

    const {user,logOut} = useContext(AuthContext)
    const [isAdmin] = useAdmin();
    const [cart] = useCard();

        const handleLogOut = () =>{
            logOut()
            .then(()=>{})
            .catch(error => console.log(error));
        }

    const navOptions = <>
                        <li><Link to='/'>Home</Link></li>
                        <li><Link to='/menu'>Our Menu</Link></li>
                        <li><Link to='/order/salad'>Order Food</Link></li>
                        
                        {
                            user && isAdmin && <li><Link to='/dashbord/adminHome'>Dashbord</Link></li>
                        }
                        {
                            user && !isAdmin && <li><Link to='/dashbord/userHome'>Dashbord</Link></li>
                        }
                        <li>
                            <Link to='/dashbord/cart'>
                            <button className="btn h-3 min-h-6">
                                <FaShoppingCart className='mr-3'></FaShoppingCart>
                                <div className="badge badge-secondary">+{cart.length}</div>
                            </button>
                            </Link>
                        </li>
                        {
                            user?<>
                            {/* <span>{user?.displayName}</span> */}
                                <button onClick={handleLogOut} className=" btn-ghost">Log Out</button>
                            </> : <>
                                <li><Link to='/login'>Login</Link></li>
                            </>
                        }
                        
    </>
    return (
        <>
            <div className="navbar max-w-5xl fixed z-10 bg-opacity-30 bg-black text-white">
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow">
                       {navOptions}
                    </ul>
                    </div>
                    <a className="btn btn-ghost text-xl">Bistro Boss</a>
                </div>
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal px-1">
                    {navOptions}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn">Button</a>
                </div>
            </div>
        </>
    );
};

export default NavBar;