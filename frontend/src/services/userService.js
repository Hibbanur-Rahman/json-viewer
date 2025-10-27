import Request from "@/config/apiConfig";
import apiUrls from "@/config/apiUrls";

const Login = async (email, password) =>
  Request({
    method: "post",
    url: `${apiUrls.login}`,
    data: { email, password },
  });


const ForgotPassword = async (payload) =>
  Request({
    method: "post",
    url: `${apiUrls.ForgotPassword}`,
    data: payload,
  });

const ResetPassword = async (payload) =>
  Request({
    method: "post",
    url: `${apiUrls.ResetPassword}`,
    data: payload,
    secure: true,
  });

const GetUserById=async(userId)=>{
  return Request({
    method: "get",
    url: `${apiUrls.user}/${userId}`,
    secure: true,
  });
}
const UserService = {
  Login,
  ForgotPassword,
  ResetPassword,
  GetUserById,
};
export default UserService;
