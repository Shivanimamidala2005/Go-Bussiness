import Cookies from "js-cookie";

export const loginUrl =
  "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/auth/signin";

export const refUrl =
  "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals";

export const getAuthHeader = () => {
  const token = Cookies.get("jwt_token");
  return {
    Authorization: `Bearer ${token}`,
  };
};
