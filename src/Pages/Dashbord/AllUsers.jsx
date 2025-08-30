
import { useQuery } from '@tanstack/react-query';
import SectionTitel from '../../Cpmponent/SectionTite/SectionTitel';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { FaTrashAlt, FaUsers } from 'react-icons/fa';
import Swal from 'sweetalert2';

const AllUsers = () => {
    const axiosSecure = useAxiosSecure()
    const {data: users = [], refetch} = useQuery({
        queryKey : ['users'],
        queryFn: async () =>{
            const res = await axiosSecure.get('/users');
            return res.data;
        }
    })
    const handlMakeAdmin = user => {
        axiosSecure.patch(`/users/admin/${user._id}`)
        .then(res => {
            console.log(res.data)
            if(res.data.modifiedCount > 0){
                refetch();
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: `${user.name} is an Admin Now!`,
                    showConfirmButton: false,
                    timer: 1500
                });
                console.log(timer)
            }
        })
    }
    const handleDelete = user =>{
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
               
                    axiosSecure.delete(`/users/${user._id}`)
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
                subHeading={'How many??'}
                heading={'Manage all users'}
            >
            </SectionTitel>
            <div className='flex justify-evenly mt-4'>
                <h1 className="text-3xl font-bold">All Users:</h1>
                <h1 className="text-3xl font-bold">Total Users: {users.length}</h1>
            </div>
            <div className="overflow-x-auto my-4">
                <table className="table table-zebra">
                    {/* head */}
                    <thead>
                    <tr className='text-black text-xl font-medium'>
                        <th></th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                    <tbody>
                        {
                            users.map((user,index) => <tr key={user._id}>
                                <th>{index + 1 }</th>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    { user.role === 'admin' ? 'Admin' :  <button onClick={() => handlMakeAdmin(user)} className="btn btn-lg bg-orange-600 text-2xl"><FaUsers className='text-white'></FaUsers></button>}
                                </td>
                                <td> 
                                    <button onClick={() => handleDelete(user)} className="btn btn-ghost btn-lg txt-2xl"><FaTrashAlt className='text-red-600'></FaTrashAlt></button>
                                </td>
                            </tr> )
                        }
                        
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllUsers;