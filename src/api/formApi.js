import axios from "axios";

export const submitForm = async (formData) => {
  const response = await axios.post(
    "http://localhost:5000/api/form/submit",
    formData,
  );

  return response.data;
};
