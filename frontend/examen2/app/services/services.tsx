import axios from "axios";

const API_URL = "http://localhost:3000";

export const fetchValorPromedio = async () => {
  const response = await axios.get(`${API_URL}/promediocategoria`);
  return response.data;
};
