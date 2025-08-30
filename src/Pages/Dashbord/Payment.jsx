
import { loadStripe } from '@stripe/stripe-js';
import SectionTitel from '../../Cpmponent/SectionTite/SectionTitel';
import { Elements } from '@stripe/react-stripe-js';
import CheckOut from './CheckOut';


// TODO add publishable key
const stripsePromise = loadStripe(import.meta.env.VITE_Payment_Getway_pk);

const Payment = () => {
    return (
        <div>
            <SectionTitel heading={'payment'} subHeading={'please pay to eat'}></SectionTitel>
            <div>
                
                <Elements stripe={stripsePromise}>
                    <CheckOut></CheckOut>
                </Elements>
            </div>
        </div>
    );
};

export default Payment;