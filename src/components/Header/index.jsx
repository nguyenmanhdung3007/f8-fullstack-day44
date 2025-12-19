import { Button } from "@/components/ui/button";
import { useMeQuery } from "@/services/auth";
import { useNavigate } from "react-router";

function Header() {
  let navigate = useNavigate();
  const { isLoading, isFetching, data: currentUser } = useMeQuery();

  if (isFetching || isLoading) {
    return (
      <div className="h-10" /> // placeholder giữ layout
    );
  }
  return (
    <div>
      {!isLoading &&
        (currentUser ? (
          <h1 className="text-center h-10">Hi, {currentUser.firstName}</h1>
        ) : (
          <div className="flex gap-3 h-10">
            <Button variant="outline" onClick={() => navigate("/register")}>
              Sign up
            </Button>
            <Button onClick={() => navigate("/login")}>Sign in</Button>
          </div>
        ))}
    </div>
  );
}

export default Header;
