import emoji from "../assets/emoji.png";

export default function Logo() {
  return (
    <div>
      <img src={emoji} alt="" className="emoji" />;
    </div>
  );
}
