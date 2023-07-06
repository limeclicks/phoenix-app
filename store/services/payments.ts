import baseAxios from "./baseAxios";

export const getCheckOutLink = async (priceId) => {
  const response = await baseAxios.get(`/payments/create-checkout-session/${priceId}`);
  return response.data;
}

export const getCheckOutUpdateLink = async (priceId) => {
  const response = await baseAxios.get(`/payments/update-checkout-session/${priceId}`);
  return response.data;
}
