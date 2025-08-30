import axios from "axios";

const auxiosPublic = axios.create({
    baseURL:'https://bistro-boss-server-two-cyan.vercel.app'
})

const useAxiosPublic = () => {
    return auxiosPublic;
};

export default useAxiosPublic;