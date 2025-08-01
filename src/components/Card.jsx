const Card = ({ image, title, description, reverse }) => {
  return (
    <div>
      <div className="container">
        <div
          className={`row align-items-center my-5 ${
            reverse ? "flex-row-reverse" : " "
          }`}
        >
          <div className="col-md-6">
            <img className="img-fluid" src={image} alt="" />
          </div>
          <div className="col-md-6">
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
