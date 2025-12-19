import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetPostsQuery, useGetTodosQuery } from "@/services/propKey";
import { truncateByWords } from "@/utils/string";
import { useEffect, useState } from "react";
import { ReactSortable } from "react-sortablejs";



function PropKey() {
  const { data: todos, isLoading: todoLoading } = useGetTodosQuery();
  const { data: postsData, isLoading: postLoading } = useGetPostsQuery();

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    if (postsData) {
      setPosts(postsData.map((item) => ({ ...item })));
    }
  }, [postsData]);

  const isLoading = todoLoading || postLoading;

  if (isLoading) {
    return <div>Loading....</div>;
  }

  return (
    <div className="space-y-8 p-8">
      <h1 className="text-center text-xl font-bold">
        Sử dụng prop "key" đúng đắn
      </h1>

      <div className="grid grid-cols-1 gap-20 md:grid-cols-2">
        {/* todo */}

        <Card>
          <CardHeader>
            <CardTitle className="text-center">Todo List</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {todos &&
                todos.map((todo, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 rounded-md border border-gray-100 bg-gray-50 p-3"
                  >
                    <span>{index + 1}</span>
                    <span
                      className={
                        todo.completed ? "text-gray-400 line-through" : ""
                      }
                    >
                      {todo.title}
                    </span>
                  </li>
                ))}
            </ul>
          </CardContent>
        </Card>

        {/* post */}

        <Card>
          <CardHeader>
            <CardTitle className="text-center">Posts List</CardTitle>
          </CardHeader>
          <CardContent>
            <ReactSortable
              tag="ul"
              list={posts}
              setList={setPosts}
              animation={200}
              className="flex gap-2 flex-col"
            >
              {posts &&
                posts.map((post) => (
                  <li
                    key={post.id}
                    className="rounded-lg border bg-white p-4 shadow-sm transition-shadow hover:shadow-md active:border-amber-400 "
                  >
                    <h3 className="font-semibold ">
                      {truncateByWords(post.title, 4)}
                    </h3>
                  </li>
                ))}
            </ReactSortable>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default PropKey;
