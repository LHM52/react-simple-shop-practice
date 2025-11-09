import Product from "./Product";
import type { MockDataType } from "../mock/mockData";

interface ProductsProps {
  shoes: MockDataType[];
}

const Products = ({ shoes }: ProductsProps) => {
  return (
    <div className="w-full flex justify-center">
      <div className="max-w-[1200px] md:flex md:flex-wrap  md:justify-center">
        {shoes.map((shoes: MockDataType) => (
          <Product key={shoes.id} {...shoes} />
        ))}
      </div>
    </div>
  );
};

export default Products;
