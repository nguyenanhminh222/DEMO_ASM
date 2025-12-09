import config from "../config/config"; // dùng đường dẫn relative

export const getProducts = () => config.get("/products");
export const getProductById = (id) => config.get(`/products/${id}`);
