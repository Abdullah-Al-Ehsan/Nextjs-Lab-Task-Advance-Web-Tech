
export default function ErrorAlert({ messages }: { messages: string[] }) {
  if (messages.length === 0) return null;

  return (
    <ul role="alert" style={{ color: "#b91c1c" }}>
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  );
}

