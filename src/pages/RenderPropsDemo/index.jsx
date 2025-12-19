import DataFetcher from "@/components/DataFetcher";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function RenderPropsDemo() {
  return (
    <div className="space-y-8 p-8">
      <h1 className="text-center text-xl font-bold">Render Props Demo</h1>

      <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
        {/* user */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Users List</CardTitle>
          </CardHeader>
          <CardContent>
            <DataFetcher url="https://jsonplaceholder.typicode.com/users?_limit=3">
              {({ data, loading, error }) => {
                if (loading) return <p>Loading.....</p>;
                if (error) return <p>Error: {error}</p>;
                return (
                  <div className="space-y-3">
                    {data &&
                      data.map((user) => (
                        <div
                          key={user.id}
                          className="rounded border bg-gray-50 p-3"
                        >
                          <p className="font-bold">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.email}</p>
                        </div>
                      ))}
                  </div>
                );
              }}
            </DataFetcher>
          </CardContent>
        </Card>

        {/* post */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Posts List</CardTitle>
          </CardHeader>
          <CardContent>
            <DataFetcher url="https://jsonplaceholder.typicode.com/posts?_limit=5">
              {({ data, loading, error }) => {
                if (loading) return <p>Loading.....</p>;
                if (error) return <p>Error: {error}</p>;
                return (
                  <div className="space-y-3">
                    {data &&
                      data.map((post) => (
                        <li key={post.id} className="text-sm">
                          {post.title}
                        </li>
                      ))}
                  </div>
                );
              }}
            </DataFetcher>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default RenderPropsDemo;
