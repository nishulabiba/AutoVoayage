import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { HomeIcon } from "@heroicons/react/24/solid"; // Corrected import
import { useLoginMutation } from "../../redux/api/api";
import { useAppDispatch } from "../../redux/features/hook";
import { setUser } from "../../redux/features/auth/authSlice";
import { verifyToken } from "../../utils/verifyToken";

const Login = () => {
  const [loginError, setLoginError] = useState("");
  // const location = useLocation();
  // const navigate = useNavigate();
  // const from = location.state?.from?.pathname || "/";
  
  const [login, { isLoading }] = useLoginMutation();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    }
  }); 
  const dispatch = useAppDispatch();
  const onSubmit = async (data: object) => {
    try {
      const response = await login(data).unwrap();
      console.log("Login successful:", response);
      console.log("token:", response.token);
      const user = verifyToken(response.token)
      console.log(user);
      dispatch(setUser({
        user: user,
        token: response?.token
      }))
      // // Navigate to the redirect path after successful login
      // navigate(from, { replace: true });
    } catch (error: unknown | null) {
      console.error("Login failed:", error);
      setLoginError(
         "Invalid email or password. Please try again."
      );
    }
  };

  return (
    <>
      <Helmet>
        <title>Cafeteria | Login</title>
      </Helmet>
      <div className="hero min-h-screen bg-slate-200 text-base-200">
        <div className="hero-content flex-col md:flex-row">
          <div className="text-center md:w-1/2 lg:text-left">
            <h1 className="text-6xl font-bold">Login now!</h1>
            <p className="pt-2 text-sm text-slate-400">
              Welcome back! Please log in to access your account and enjoy our services.
            </p>
            <img 
              className="-mt-8 w-full" 
              src="/api/placeholder/400/320" 
              alt="Login illustration" 
            />
          </div>
          <div className="card md:w-1/2 max-w-sm shadow-2xl bg-slate-100 text-base-200">
            <form onSubmit={handleSubmit(onSubmit)} className="card-body">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="Email"
                  className={`input input-bordered ${errors.email ? "input-error" : ""}`}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Please enter a valid email address"
                    }
                  })}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  placeholder="Password"
                  className={`input input-bordered ${errors.password ? "input-error" : ""}`}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters"
                    }
                  })}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
                )}
                <label className="label">
                  <Link to="/recover-password" className="label-text-alt link link-hover">
                    Forgot password?
                  </Link>
                </label>
              </div>
              
              <div className="form-control mt-6">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!isValid || isLoading}
                >
                  {isLoading ? "Logging in..." : "Login"}
                </button>
              </div>
              
              {loginError && (
                <p className="text-red-500 text-center mt-2">{loginError}</p>
              )}
            </form>
            
            <p className="text-center text-slate-500">
              <small>
                New Here?{" "}
                <Link to="/signup" className="text-primary">
                  Create an account
                </Link>
              </small>
            </p>
            <p className="text-center text-sm text-slate-500 pt-2">or</p>
            <Link to="/" className="my-5 text-center flex justify-center items-center gap-1 text-slate-400">
              <HomeIcon className="w-5 h-5" /> 
              <span className="text-sm text-primary">Home</span> 
            </Link>
            
            <footer className="text-center mt-4 pb-4 text-slate-500">
              <Link to="/privacy-policy" className="link link-hover text-sm">
                Privacy Policy
              </Link>
              {" | "}
              <Link to="/terms-of-service" className="link link-hover text-sm">
                Terms of Service
              </Link>
            </footer>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;