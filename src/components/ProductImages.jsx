import image1 from "../assets/image1.jpg";
import image2 from "../assets/image2.jpg";
import image3 from "../assets/image3.jpg";
import image4 from "../assets/image4.jpg";

function ProductImages() {
  return (
    <section className="product-images">
      <a href="#">
        <img src={image4} alt="" className="large-image " />
      </a>

      <div className="small-images">
        <a href="#" className="small">
          <img src={image2} alt="" className=" thumbnail" />
        </a>
        <a href="#" className="small">
          <img src={image3} alt="" className="thumbnail" />
        </a>
        <a href="#" className="small">
          <img src={image1} alt="" className="thumbnail" />
        </a>
      </div>
    </section>
  );
}
export default ProductImages;
