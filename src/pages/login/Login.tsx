import GoogleIcon from "@mui/icons-material/Google";
import logo from "../../assets/quizziaLogo.jpg";
import {
  handleSuccess,
  handleError,
  googleLogin,
  emailLogin,
} from "../../api/loginApi";
import { useGoogleLogin, type TokenResponse } from "@react-oauth/google";
// import SigninForm from "./SigninForm";
import { useAppDispatch, useAppSelector } from "../../hooks";
import {
  setUsername,
  setPassword,
  setToken,
  setIsLoggedIn,
} from "../../features/appSlice";
import {
  type UserResp,
  setUserEmail,
  setFirstName,
  setLastName,
  setUserId,
  setPictureUrl,
  setUserFullName,
  setUsersName,
} from "../../features/userSlice";

const Login = () => {
  const dispatch = useAppDispatch();
  const context = useAppSelector((state) => state.app);

  const setUserState = (user: UserResp, token: string) => {
    if (user.picture === null) user.picture = "";

    dispatch(setUserEmail(user.email));
    dispatch(setFirstName(user.first_name));
    dispatch(setLastName(user.last_name));
    dispatch(setUserId(user.id));
    dispatch(setPictureUrl(user.picture));
    dispatch(setUsersName(user.username));
    dispatch(setUserFullName(user.full_name));
    dispatch(setToken(token));
    dispatch(setIsLoggedIn(true));
  };

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse: TokenResponse) => {
      const googleInfo = await handleSuccess(tokenResponse);
      googleLogin(
        context.devUrl,
        googleInfo.name,
        googleInfo.email,
        googleInfo.name,
        googleInfo.picture
      )
        .then((resp) => {
          const j = resp.data;
          if (j.error === 0) {
            setUserState(j.user, j.access_token);
          }
        })
        .catch((e) => console.log(e.message));
    },
    onError: handleError,
  });

  const handleEmailLogin = () => {
    emailLogin(context.devUrl, context.username, context.password)
      .then((resp) => {
        const j = resp.data;
        if (j.error === 0) {
          setUserState(j.user, j.access_token);
        }
      })
      .catch((e) => console.log(e.message));
  };

  return (
    <div className="w-screen h-screen lg:grid lg:grid-cols-[0.5fr_1.5fr] bg-white">
      <div className="relative h-full w-full flex flex-col justify-center items-center px-10 bg-indigo-100/70 shadow-2xl">
        <div className="rounded-full overflow-hidden absolute top-0 m-8">
          <img src={logo} alt="Quizzia Logo" className=" w-96" />
        </div>
        <div className="grid gap-2 absolute top-[60%] md:top-[55%] lg:top-1/2">
          <div>
            <label htmlFor="un" className="text-sm font-medium text-content">
              Username
            </label>
            <input
              name="un"
              type="text"
              className="input"
              onChange={(e) => dispatch(setUsername(e.target.value))}
            />
          </div>
          <div>
            <label htmlFor="pw" className="text-sm font-medium text-content">
              Password
            </label>
            <input
              name="pw"
              type="password"
              className="input"
              onChange={(e) => dispatch(setPassword(e.target.value))}
            />
          </div>
          <button className="btn-themeSapphire" onClick={handleEmailLogin}>
            Sign in with Email
          </button>
          <button
            className="btn-themeSapphire flex gap-2 px-16"
            onClick={() => handleGoogleLogin()}
          >
            <GoogleIcon />
            Sign in with Google
          </button>
        </div>
      </div>
      <div>Some sort of image goes here</div>
    </div>
  );
};

export default Login;
