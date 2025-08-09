import { Link, useHistory } from "react-router-dom";
import useUserStore from "../zustand";
import { useEffect } from "react";

function NavBar() {
  const { user, setUser } = useUserStore();
  console.log("store >>", user);

  useEffect(() => {
    const userData = {
      id: 1,
      name: "Yusuf",
    };
    setTimeout(() => {
      setUser(userData);
    }, 5000)
  }, []);

  let history = useHistory();

  const handleClick = () => {
    history.push("/about");
  };

  return (
    <div>
      <div className="nav-bar">
        <div className="logo">
          <h3>
            <Link to="/">TRAVEL</Link>
          </h3>
        </div>
        <div className="links">
          <Link to="/welcome">Welcome</Link>
          <a onClick={handleClick}>About Us</a>
          <Link to="Corporate Solutions">Corporate Solutions</Link>
          <Link to="Leisure Travel">Leisure Travel</Link>
          <Link to="Blog">Blog</Link>
          <Link to="Reach out">Reach out</Link>
          <Link to="Enquiry">Enquiry</Link>
        </div>
        <div className="buttons">
          {user ? (
            <>{user.name}</>
          ) : (
            <>
              <button className="register">Register</button>
              <button className="login">Login</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default NavBar;
