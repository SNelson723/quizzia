import { type TokenResponse } from "@react-oauth/google";
import axios from "axios";

export const handleSuccess = async (tokenResponse: TokenResponse) => {
  const accessToken = tokenResponse.access_token;
  if (accessToken) {
    // Call Google userinfo endpoint with access token
    const userInfo = await axios
      .get("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((res) => res.data);

    return userInfo;
  }
};

export const handleError = () => {
  console.log("Login Failed");
};

export const emailLogin = async (
  url: string,
  username: string,
  password: string
) => {
  const json = await axios({
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    url: `${url}auth/login`,
    data: { username, password },
  });
  return json;
};

export const createUser = async (
  url: string,
  username: string,
  password: string,
  email: string
) => {
  const json = await axios({
    method: "POST",
    url: `${url}auth/create`,
    data: { username, password, email },
  });
  return json;
};

export const logout = async (url: string) => {
  const json = await axios.post(url + "auth/logout", {
    withCredentials: true,
  });
  return json;
};

export const googleLogin = async (
  url: string,
  username: string,
  email: string,
  full_name: string,
  picture: string
) => {
  const json = await axios({
    method: "POST",
    url: `${url}auth/google_login`,
    data: { username, email, full_name, picture },
  });

  return json;
};
