import axios from "axios";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(__dirname, '../../../.env') });
const CDN_URL = process.env.CDN_URL;

if(!CDN_URL){
    throw new Error("CDN_URL is not set");
}

const cdnInstance = axios.create({
    baseURL: CDN_URL,
})

export const uploadFile = async (file: File) : Promise<{
    message: string;
    key: string;
    url: string;
}> => {
    const formData = new FormData();
    formData.append("file", file);
    const response = await cdnInstance.post("/upload", formData);
    return {
        message: response.data.message,
        key: response.data.key,
        url: `${CDN_URL}/get/${response.data.key}`,
    };
}

export const getFile = async (key: string) : Promise<File> => {
    try {
        const response = await axios.get(`${CDN_URL}/get/${key}`, {
          responseType: 'blob',
        });
        return response.data;
      } catch (err) {
        console.error(err)
        throw new Error('Failed to fetch file from CDN');
      }
}