import { Button } from "@/components/ui/button";
import { useState } from "react";
import UserProfile from "./components/UserProfile";
import ProductList from "./components/ProductList";

function HOCDemo() {
  const [userLoading, setUserLoading] = useState(true);
  const [productLoading, setProductLoading] = useState(true);
  return (
    <div className="space-y-8 p-8">
      <h1 className="text-center text-xl font-bold"> Higher Order Component</h1>

      <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
        {/* user */}
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-col">
            <h2 className="text-xl font-semibold text-center">User Profile</h2>
            <Button
              className="mb-5 mt-2"
              onClick={() => setUserLoading(!userLoading)}
            >
              Toggle User Loading
            </Button>
            <UserProfile isLoading={userLoading} />
          </div>
        </div>

        {/* product */}
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-col">
            <h2 className="text-xl font-semibold text-center">Product List</h2>
            <Button
              className="mb-5 mt-2"
              onClick={() => setProductLoading(!productLoading)}
            >
              Toggle Product Loading
            </Button>
            <ProductList isLoading={productLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HOCDemo;
