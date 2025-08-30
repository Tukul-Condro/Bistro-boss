import React from 'react';
import { FaAd, FaBook, FaCalendar, FaHome, FaList, FaListUl, FaPaypal, FaSearch, FaShoppingCart, FaUsers, } from 'react-icons/fa';
import { NavLink, Outlet } from 'react-router-dom';
import useCard from '../Hooks/useCard';
import { FaEnvelope, FaUtensils } from 'react-icons/fa6';
import useAdmin from '../Hooks/useAdmin';

const Dashbord = () => {
    const [cart] = useCard();

    //  TODO: get isAdmin value from the database
    const [isAdmin] = useAdmin();
    // const isAdmin = false;
    // console.log(typeof isAdmin)
    return (
        <div className='flex max-w-5xl mx-auto'>
            <div className="w-64 min-h-screen bg-orange-400 px-3  ">
                <ul className="menu my-2 py-3">
                    <div className='mt-5 mb-10'>
                        <h1 className='text-center text-3xl font-bold'>BISTRO BOSS</h1>
                        <p className='text-center text-2xl font-light'>RESTAURANT</p>
                    </div>
                    {
                        isAdmin?
                        <>
                        {/* Admin nav link */}
                            <li>
                            <NavLink to='/dashbord/adminHome'>
                            <FaHome></FaHome>
                            Admin Home
                            </NavLink>
                            </li>
                            <li>
                            <NavLink to='/dashbord/addItems'>
                            <FaUtensils></FaUtensils>
                           Add Items
                            </NavLink>
                            </li>
                            <li>
                            <NavLink to='/dashbord/manageItems'>
                            <FaListUl></FaListUl>
                            Manage Items
                            </NavLink>
                            </li>
                            <li>
                            <NavLink to='/dashbord/manageBookings'>
                            <FaBook></FaBook>
                            Manage Bookings
                            </NavLink>
                            </li>
                            <li>
                            <NavLink to='/dashbord/users'>
                            <FaUsers></FaUsers>
                            All Users
                            </NavLink>
                            </li>
                        </>
                        :
                        <>
                        {/* User nav link */}
                            <li>
                            <NavLink to='/dashbord/userHome'>
                            <FaHome></FaHome>
                            User Home
                            </NavLink>
                            </li>
                            <li>
                                <NavLink to='/dashbord/paymentHistory'>
                                <FaCalendar></FaCalendar>
                                Payment History
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to='/dashbord/payment'>
                                <FaPaypal></FaPaypal>
                                Payment
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to='/dashbord/cart'>
                                <FaShoppingCart></FaShoppingCart>
                                My cart ({cart.length})
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to='/dashbord/addReview'>
                                <FaAd></FaAd>
                                Add Review
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to='/dashbord/mybooking'>
                                <FaList></FaList>
                                My Bookking
                                </NavLink>
                            </li>
                        </>
                    
                        
                    }
                   

                    {/* share nav links */}
                    <div className="divider "></div>

                    <li>
                        <NavLink to='/'>
                        <FaHome></FaHome>
                           Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/order/salad'>
                        <FaSearch></FaSearch>
                           Menu
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to='/'>
                        <FaEnvelope></FaEnvelope>
                           Contact
                        </NavLink>
                    </li>
                </ul>
            </div>
            {/* dashbord content */}
            <div className='flex-1 text-center p-5'>
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Dashbord;