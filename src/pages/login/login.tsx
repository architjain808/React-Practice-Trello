import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { login } from "../../store/authSlice";
import "./login.scss";

type Inputs = {
  email: string;
};

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Inputs>();

  async function loginFormSubmit(data: Inputs) {
    try {
      const response = await axios.get(
        `http://localhost:4000/users?email=${data.email}`,
      );
      const users = response.data;

      if (users.length > 0) {
        dispatch(login(users[0]));
        navigate("/");
      } else {
        setError("email", { message: "User not found" });
      }
    } catch (error) {
      setError("email", {
        message: "Failed to connect to server",
      });
    }
  }

  return (
    <div className="form-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit(loginFormSubmit)}>
        <div className="d-flex flex-column mb-3">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Email is invalid" },
            })}
          />
          {errors.email && (
            <p
              className="errorMessage"
              style={{ color: "red", fontSize: "0.8rem" }}
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
