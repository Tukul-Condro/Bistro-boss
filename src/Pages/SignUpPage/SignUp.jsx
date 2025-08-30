
import { useContext } from 'react';
import { Helmet } from 'react-helmet-async';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../provider/AuthProvider';
import Swal from 'sweetalert2'
import useAxiosPublic from '../../Hooks/useAxiosPublic';
import GoogleSignIn from '../../SocialLogin/GoogleSignIn';


const SignUp = () => {
    const axiosPublic = useAxiosPublic();
    const { register,handleSubmit,reset,formState: { errors },} = useForm ();
    const {creatUser,updateUserProfile} = useContext(AuthContext)
    const navigate = useNavigate();

    const onSubmit = (data) => {
        // console.log(data)
        creatUser(data.email, data.password)
        .then(result =>{
            const loggedUser = result.user;
            console.log(loggedUser);
            updateUserProfile(data.name, data.photoURL)
            .then(()=>{
                // console.log('user profile info update')
                const userInfo = {
                    name: data.name,
                    email: data.email,
                }
                axiosPublic.post('/users', userInfo)
                .then(res => {
                    if(res.data.insertedId){
                        console.log('user add to the database')
                        reset()
                        Swal.fire("User Create Successfully");
                        navigate('/');
                    }
                })
                
            })
            .catch(error => console.log(error))
        })
    }
 const handleGoogleSignIn = () =>{

 }

    return (
        <>
            <Helmet>
                <title>Bistro Boss | SignUp</title>
            </Helmet>
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <div className="text-center w-1/2 lg:text-left">
                        <h1 className="text-5xl font-bold">Sign Up!</h1>
                        <p className="py-6">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi. In deleniti eaque aut repudiandae et a id nisi.
                        </p>
                    </div>
                    <div className="card bg-base-100 md:w-1/2 max-w-sm shrink-0 shadow-2xl">
                        <form onSubmit={handleSubmit(onSubmit)} className="card-body">
                            <div className="form-control">
                            <label className="label">
                                <span className="label-text">Name</span>
                            </label>
                            <input  type="text" {...register("name",{ required: true })} name='name' placeholder="Name" className="input input-bordered" />
                            {errors.name && <span className='text-red-600'>Name is required</span>}
                            </div>
                            <div className="form-control">
                            <label className="label">
                                <span className="label-text">Photo URL</span>
                            </label>
                            <input  type="text" {...register("PhotoURL",{ required: true })}  placeholder="Photo URL" className="input input-bordered" />
                            {errors.PohotoURL && <span className='text-red-600'>Name is required</span>}
                            </div>
                            <div className="form-control">
                            <label className="label">
                                <span className="label-text">Email</span>
                            </label>
                            <input type="email" {...register("email",{ required: true })} name='email' placeholder="email" className="input input-bordered"  />
                            {errors.email && <span className='text-red-600'>Email is required</span>}
                            </div>
                            <div className="form-control">
                            <label className="label">
                                <span className="label-text">Password</span>
                            </label>
                            <input type="password" {...register("password",
                            { required: true,
                                pattern: /(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* )/ ,
                                minLength: 6,
                                maxLength: 20 })} name='password' placeholder="password" className="input input-bordered" />
                            {errors.password?.type === "required" && <span className='text-red-600'>password is required</span>}
                            {errors.password?.type === "minLength" && <span className='text-red-600'>minimam 6 character</span>}
                            {errors.password?.type === "maxLength" && <span className='text-red-600'>Maximan 20 characters</span>}
                            {errors.password?.type === "pattern" && <span className='text-red-600'>password must be one uppercase, one lowercase, one digit and one spaceil character</span>}
                            <label className="label">
                                <a href="#" className="label-text-alt link link-hover">Forgot password?</a>
                            </label>
                            </div>
                            <div className="form-control mt-6">
                                <input  className="btn btn-primary" type="submit" value="Sign Up" />
                            </div>
                            <p className='text-center '><small>Already have an account?</small> <Link to='/login'>Login</Link></p>
                        </form> 
                        <GoogleSignIn></GoogleSignIn>      
                    </div>
                </div>
            </div>
        </>
    );
};

export default SignUp;