import "./Biznes.css";
import Card from "./Card";
function Biznes() {
  const jetData = [
    {
      title: "Private Jet Charter",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors",
      image: "./img/samalyot.png",
      reverse: false,
    },
    {
      title: "Business Jet Charter",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors",
      image: "./img/ichi.png",
      reverse: true,
    },
  ];
  return (
    <div className="container">
      <h3 className="text-center">Private Jet Performance and Specifications</h3>

      {jetData.map((item) => (
        <Card
          key={item.title}
          title={item.title}
          description={item.description}
          image={item.image}
          reverse={item.reverse}
        />
        
      ))}
    </div>
  );
}

export default Biznes;
