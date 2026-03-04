import { UserPlus, UserCheck,  CircleSlash, Pencil } from "lucide-react";
import Button from "../../../../components/ui/button/Button";
import {
  useSendFriendRequest,
  useCancelRequest,
  useAcceptRequest,
  useDeclineRequest,
} from "../../../../api/friendship/friendship.api";
import {ActionsWrapper} from "./ProfileActions.styles";

const ProfileActions = ({ user,}) => {
  const sendFriendRequest = useSendFriendRequest();
  const cancelRequest = useCancelRequest();
  const declineRequest = useDeclineRequest();
  const acceptRequest = useAcceptRequest();

  const handleSendFriendRequest = () => {
    sendFriendRequest.mutate({
      userId: user.id,
      username: user.username
    });
  }

  const handleCancelRequest = () => {
    cancelRequest.mutate({
      friendshipId: user.friendshipId,
      username: user.username
    })
  }

  const handleDeclineRequest = () => {
    declineRequest.mutate({
      friendshipId: user.friendshipId,
      username: user.username
    })
  }

  const handleAcceptRequest = () => {
    acceptRequest.mutate({
      friendshipId: user.friendshipId,
      username: user.username
    })
  }

  if (!user.friendshipStatus || user.friendshipStatus === "NONE") {
    return (
      <Button onClick={handleSendFriendRequest}>
        <UserPlus size={16}/>
        Add Friend
      </Button>
    )
  } else if (user.friendshipStatus === "SELF") {
    return (
      <Button>
        <Pencil size={16}/>
        Edit Profile
      </Button>
    )
  } else if (user.friendshipStatus === "REQUEST_SENT") {
    return (
    <Button onClick={handleCancelRequest}>
      <CircleSlash size={16}/>
      Cancel Friend Request
    </Button>
    )
  } else if (user.friendshipStatus === "REQUEST_RECEIVED") {
    return (
      <ActionsWrapper>
        <Button onClick={handleAcceptRequest}>
          <UserCheck size={16}/>
          Accept Friend Request
        </Button>

        <Button onClick={handleDeclineRequest}>
          <CircleSlash size={16}/>
          Decline 
        </Button>
      </ActionsWrapper>
    )
  } else if (user.friendshipStatus === "FRIENDS") {
    return (
    <Button>
      <UserCheck size={16}/>
      Friends
    </Button>
    )
  }
};

export default ProfileActions;
