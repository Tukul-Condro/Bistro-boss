import React from 'react';
import useAuth from '../../Hooks/UseAuth';
import Swal from 'sweetalert2';
import { useLocation, useNavigate } from 'react-router-dom';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useCard from '../../Hooks/useCard';

const FoodCard = ({item}) => {
    const {name, image, recipe, price,_id} =  item;
    const {user} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const asxiosSecure = useAxiosSecure();
    const [, refetch] = useCard();

   const handleAddToCard = (food) =>{
    if(user && user.email){
        //  send card item to the database
        console.log(user.email,food)
        const cardItem = {
            menuId: _id,
            email: user.email,
            name,
            image,
            price
        }
        asxiosSecure.post('/card',cardItem)
        .then(res =>{
            console.log(res.data)
            if(res.data.insertedId){
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: `${name} added to your card`,
                    showConfirmButton: false,
                    timer: 1500
                  });
                //   refetch card to update the car item count
                  refetch();
            }
        })
    }
    else{
        Swal.fire({
            title: "You are not login!",
            text: "Please login to Add to card",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, Login!"
          }).then((result) => {
            if (result.isConfirmed) {
             // sent to the login page
                navigate('/login',{state:{from:location}});
            }
          });
          
    }
   }
    return (
        <div>
            <div className="card bg-base-100 w-80 shadow-xl">
                                <figure>
                                    <img
                                    src={image}
                                    alt={_id} />
                                </figure>
                                <p className='absolute right-0 bg-slate-900 text-white mr-3 mt-3 px-2 py-1 '>${price}</p>
                                <div className="card-body items-center text-center">
                                    <h2 className="card-title">{name}</h2>
                                    <p>{recipe}</p>
                                    <div className="card-actions">
                                    <button onClick = {() =>handleAddToCard(item) } className="btn btn-outline border-0 border-b-4 border-orange-400 text-orange-500 bg-slate-200 mt-4">Add To card</button>
                                    </div>
                                </div>
            </div>
        </div>
    );
};

export default FoodCard;