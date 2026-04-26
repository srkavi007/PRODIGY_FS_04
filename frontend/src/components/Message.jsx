function Message({ msg, userId }) {
  return (
    <div>
      {msg.sender === userId ? "Me" : "Other"}: {msg.content}
    </div>
  );
}

export default Message;