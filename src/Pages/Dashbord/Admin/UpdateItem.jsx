
import { useLoaderData } from 'react-router-dom';
import SectionTitel from '../../../Cpmponent/SectionTite/SectionTitel';
import { useForm } from 'react-hook-form';
import useAxiosPublic from '../../../Hooks/useAxiosPublic';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const image_hosting_key= import.meta.env.VITE_IMAGE_HOSTING_KEY
const image_upload_api = `https://api.imgbb.com/1/upload?key=${image_hosting_key}`
const UpdateItem = () => {
    const {name, category, price, recipe, _id} = useLoaderData();
    console.log(category);
    const { register, handleSubmit, reset } = useForm();
    const axiosPublic = useAxiosPublic()
    const axioSecure = useAxiosSecure()

     const onSubmit = async (data) => { 
        console.log(data)
            // image upload imgbb and get an url
            const imageFile = {image: data.image[0]}
            const res = await axiosPublic.post(image_upload_api, imageFile,{
               headers:{
                    'content-type' : 'multipart/form-data'
                }
            });
            if(res.data.success){
                // now send the menu item data to the server withe the image url
                const menuItem = {
                    name: data.name,
                    category: data.category,
                    image: res.data.data.display_url,
                    price: parseFloat(data.price),
                    recipe: data.recipe
                }
                const menuRes = await axioSecure.patch(`/menu/${_id}`, menuItem)
                console.log(menuRes.data)
                if(menuRes.data.modifiedCount > 0){
                    // reset();
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: `${data.name} is update to the menu`,
                        showConfirmButton: false,
                        timer: 1500
                      });
                }
            }
            console.log("with image url",res.data);
        }
    
    return (
        <div >
            <SectionTitel
            heading={'Update an Item'} subHeading={'refresh'}
            ></SectionTitel>
            <div>
                 <div>
                    <form onSubmit={handleSubmit(onSubmit)} >
                        <fieldset className="fieldset">
                            <legend className="text-left">Recipe Name*</legend>
                            <input {...register("name",{required: true})}
                                type="text" 
                                defaultValue={name}
                                className="input select-neutral w-full" 
                                placeholder="Recipe Name" /> 
                        </fieldset>
                    <div className='flex gap-6 py-5'>
                        {/* category */}
                        <div className='form-control w-full' >
                            <legend className="text-left">Category*</legend>
                            <select defaultValue={category} {...register("category",{required: true})}
                                    className="select w-full select-neutral">
                                    <option disabled value='default'>Chose category</option>
                                    <option value='Salad'>Salad</option>
                                    <option value='Pizza'>Pizza</option>
                                    <option value='Soups'>Soups</option>
                                    <option value='Desserts'>Desserts</option>
                                    <option value='Drinks'>Drinks</option>
                            </select>
                        </div>
                        
                        {/* price */}
                        <div className='form-control w-full'>
                        <lavel className="fieldset">
                            <legend className="text-left">Price*</legend>
                            <input {...register("price",{required: true})}
                                type="number" 
                                defaultValue={price}
                                className="input select-neutral w-full" 
                                placeholder="Price" /> 
                        </lavel>
                        </div>
                    </div>
                    {/* recipe details */}
                    <div>
                    <fieldset className="fieldset ">
                        <legend className="fieldset-legend text-left">Your bio*</legend>
                        <textarea {...register("recipe",{required: true})} 
                        className="textarea textarea-neutral w-full" 
                        defaultValue={recipe}
                        placeholder="Bio"></textarea>
                    </fieldset>
                    </div>

                    <div className='form-control w-full py-5'>
                    <input {...register("image",{required: true})} type="file" className="file-input file-input-neutral  text-left " />
                    </div>

                    <div class="flex justify-start pb-5">
                        <button class="btn font-bold text-xl text-white gap-4 bg-orange-400">Update Item
                        </button>
                    </div>
                    </form>
                </div>
       
            </div>
        </div>
    );
};

export default UpdateItem;