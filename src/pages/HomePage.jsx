import { useNavigate } from "react-router-dom";

export default function HomePage() {
  console.log('hi');
  const navigate = useNavigate();

  const handleArrowClick = () => {
    navigate("/customer-details");
  };

  return (
    <div className="p-4">
      <h1>Checked Tab</h1>
      <div
        onClick={handleArrowClick}
        className="inline-flex items-center cursor-pointer"
      >
        <span className="mr-2">Registration</span>
        <span className="mr-2">Job Card</span>
        <span className="mr-2 font-bold text-black">➔</span>
      </div>
    </div>
  );
}
