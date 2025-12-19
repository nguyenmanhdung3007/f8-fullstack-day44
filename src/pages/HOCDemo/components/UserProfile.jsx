import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import withLoading from "@/hoc/withLoading";
import { useMeQuery } from "@/services/auth";

const UserProfile = withLoading(() => {
  const { data: currentUser } = useMeQuery();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Thông tin người dùng</CardTitle>
      </CardHeader>
      <CardContent>
        <p>
          <strong>FullName: </strong>
          {currentUser.lastName} {currentUser.firstName}
        </p>
        <p>
          <strong>Email:</strong> {currentUser.email}
        </p>
      </CardContent>
    </Card>
  );
});

export default UserProfile;
