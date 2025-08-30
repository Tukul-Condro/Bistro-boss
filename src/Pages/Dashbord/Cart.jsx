import React from 'react';
import SectionTitel from '../../Cpmponent/SectionTite/SectionTitel';
import useCard from '../../Hooks/useCard';
import { FaTrashAlt } from 'react-icons/fa';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { Link } from 'react-router-dom';

const Cart = () => {
    const [cart,refetch] = useCard();
    const totalPrice = cart.reduce( (total,item) => total + item.price, 0)
    const axiosSecure = useAxiosSecure();

    const handleDelete = id =>{
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
          }).then((result) => {
            if (result.isConfirmed) {
           
                axiosSecure.delete(`/card/${id}`)
                .then(res =>{
                    if(res.data.deletedCount > 0){
                        refetch();
                           Swal.fire({
                            title: "Deleted!",
                            text: "Your file has been deleted.",
                            icon: "success"
                          });
                    }
                })
            }
          });
    }

    return (
        <div>
            <SectionTitel
                subHeading={'My Cart'}
                heading={'Wanna Add more?'}
            >   
            </SectionTitel>
            <div className='flex justify-evenly mt-4'>
                <h1 className="text-3xl font-bold">Total Item:{cart.length}</h1>
                <h1 className="text-3xl font-bold">Total price:{totalPrice}</h1>
                { cart.length? <Link to="/dashbord/payment"> <button className='btn bg-orange-400'>Pay</button>
                    </Link> :
                    <button disabled className='btn bg-orange-400'>Pay</button>
                }
            </div>
            <div className="overflow-x-auto mt-5">
                <table className="table w-full">
                    {/* head */}
                    <thead >
                    <tr className='bg-orange-400 text-white '>
                        <th>No.</th>
                        <th>ItemImage</th>
                        <th>ItemName</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody className='mt-4 '>
                                {cart.map((item,index)=><tr key={item._id}>
                                <td className='font-bold'>
                                    {index + 1}
                                </td>
                                <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                    <div className="mask mask-squircle h-12 w-12 items-center">
                                        <img
                                        src={item.image}
                                        alt="item image" />
                                    </div>
                                    </div>
                                </div>
                                </td>
                                <td>
                                 <div className="font-bold">{item.name}</div>
                                </td>
                                <td>{item.price}</td>
                                <th>
                                <button onClick={() => handleDelete(item._id)} className="btn btn-ghost btn-lg"><FaTrashAlt className='text-red-600'></FaTrashAlt></button>
                                </th>
                            </tr> 

                        )}
                    </tbody>
                </table>
                </div>
            
        </div>
    );
};

export default Cart;