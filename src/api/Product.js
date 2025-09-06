import axios from "axios";
import { URL } from "../config";



export const createProduct = async (data) => {
  try {
    const response = await axios.post(`${URL}/product`,data,{
        headers: {
            'Content-Type': 'multipart/form-data',
          },
    });
    console.log(response, "resppp-----p")
    return response;
  } catch (error) {
    console.error('Error Create product :', error);
    throw error;
  }
};