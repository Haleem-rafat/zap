import usersService from '@services/users.service';
import { useParams } from 'react-router-dom';
import useSWR from 'swr';

export default function UsersDetails() {
  const { userId } = useParams();
  const {
    data: userByIdData,
    isLoading: userByIdloading,
    mutate: userByIdMutate,
  } = useSWR(
    ['user-by-id', userId],
    () => userId && usersService.usersById(userId).then((data) => data.payload.data)
  );

  console.log(userByIdData);

  return <div>UsersDetails</div>;
}
