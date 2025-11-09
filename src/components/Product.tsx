import { Link } from "react-router-dom";
import type { MockDataType } from "../mock/mockData";
import { useDispatch } from "react-redux";
import { addWatch } from "../store/watchSlice";

const Product = ({ id, title, content, price }: MockDataType) => {
  const dispatch = useDispatch();

  const imgSrc = `https://codingapple1.github.io/shop/shoes${id + 1}.jpg`;
  const handleClick = () => {
    dispatch(
      addWatch({
        id,
        title: title,
        img: imgSrc,
      })
    );
  };

  return (
    <Link to={`/detail/${id}`} className="w-1/3 py-10">
      <div onClick={handleClick} className="flex items-center flex-col ">
        <img src={imgSrc} width={"50%"} alt="신발사진" />
        <h4>{title}</h4>
        <p>{content}</p>
        <p>{price}</p>
      </div>
    </Link>
  );
};

export default Product;
