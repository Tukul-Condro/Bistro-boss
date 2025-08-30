import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useEffect, useState } from "react";
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import useCart from '../../Hooks/useCard';
import useAuth from "../../Hooks/UseAuth";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const CheckOut = () => {
    const [error, SetError] = useState('');
    const [clientSecret, setClientSecret] = useState('');
    const [transactionId, setTransactionId] = useState('');
    const stripe = useStripe();
    const element = useElements();
    const {user} = useAuth();
    const axiosSecure = useAxiosSecure();
    const [cart,refetch] = useCart();
    const totalPrice = cart.reduce( (total, item) => total + item.price , 0);
    const navigate = useNavigate();

    useEffect(()=>{
            if(totalPrice > 0){
                axiosSecure.post('/creaet-payment-intent',{price: totalPrice})
                    .then(res =>{
                        console.log(res.data.clientSecret);
                        setClientSecret(res.data.clientSecret);
                    })
            }

        },[axiosSecure, totalPrice])

    const handleSubmit = async (event) =>{
            event.preventDefault();

            if(!stripe || !element){
                return
            }
            const card = element.getElement(CardElement);
            if(card === null){
                return
            }
            const {error,paymentMethod} = await stripe.createPaymentMethod({
                type:'card',
                card,
            })
            if(error){
                console.log('payment error',error);
                SetError(error.message);
            }
            else{
                console.log('payment method',paymentMethod);
                SetError('');
            }
            // // payment method
            const {paymentIntent, error: confirmError} = await stripe.confirmCardPayment( clientSecret,{
                    payment_method:{
                        card: card,
                        billing_details:{
                            email: user?.email || 'anonymous',
                            name: user?.displayName || 'anonymous',
                        },
                    },
                });

                if(confirmError){
                    console.log('confirm error')
                 }
                else{
                console.log('payment intent',paymentIntent)
                    if(paymentIntent.status === 'succeeded'){
                            console.log('transaction id', paymentIntent.id);
                            setTransactionId(paymentIntent.id);
                        // now save the payment  in database
                        const payment ={
                                    email: user.email,
                                    price: totalPrice,
                                    transactionId: paymentIntent.id,
                                    date: new Date(), //utc date convert, use moment js to
                                    cartIds: cart.map(item => item._id),
                                    menuItemIds: cart.map(item => item.menuId),
                                    status: 'pending',
                        }
                   
                        const res = await axiosSecure.post('/payments', payment);
                        console.log('payment save', res.data);
                        refetch();
                        if(res.data?.paymentResult?.insertedId){
                            Swal.fire({
                                position: "top-end",
                                icon: "success",
                                title: "payment success",
                                showConfirmButton: false,
                                timer: 1500
                                });
                                navigate('/dashbord/paymentHistory')
                        }
                    }
                
                }
            }
        return (
            <div>
                
                <form onSubmit={handleSubmit}>
                    <CardElement
                        options={{
                            style: {
                                base: {
                                fontSize: '16px',
                                color: '#424770',
                                '::placeholder': {
                                    color: '#aab7c4',
                                },
                                },
                                invalid: {
                                color: '#9e2146',
                                },
                            },
                        }}
                    />
                    <button className="btn btn-primary" type="submit" 
                    disabled={!stripe || !clientSecret}>
                        Pay
                    </button>
                    <p className="text-red-500">{error}</p>
                    {transactionId && <p className="text-green-600">Your transaction id: {transactionId}</p>}
                </form>
            </div>
        );
    }



export default CheckOut;