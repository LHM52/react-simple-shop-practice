import { useParams } from "react-router-dom";
import type { RouteProps } from "../routes/routes";
import styled from "styled-components";
import { useContext, useEffect, useState } from "react";
import TabUi from "../components/TabUi";
import { cn } from "../utils/cn";
import { Context1 } from "../context/Context1";
import { useDispatch } from "react-redux";
import { addCartItem } from "../store/cartSlice";

const Btn = styled.button`
  background: ${(props) => props.color};
  color: ${(props) => (props.color === "blue" ? "white" : "black")};
  padding: 10px;
`;

const Detail = ({ shoes }: RouteProps) => {
  const 재고 = useContext(Context1);

  const [count, setCount] = useState<number>(0);
  const [modalCount, setModalCount] = useState<number>(2);
  const [isAlertModal, setIsAlertModal] = useState<boolean>(true);
  const [input, setInput] = useState<string>("");
  const [fade, setFade] = useState<boolean>(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (modalCount > 0) {
      const timer = setTimeout(() => {
        setModalCount((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }

    if (modalCount === 0) {
      setIsAlertModal(false);
    }
  }, [modalCount, setModalCount]);

  useEffect(() => {
    if (input !== "" && !/^\d*$/.test(String(input))) {
      console.log("숫자만 입력해 주세요.");
      setInput("");
      return;
    }
  }, [input, setInput]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFade(true);
    }, 10);

    return () => clearTimeout(timer);
  }, []);

  const { id } = useParams();
  let parsedId: number;
  let shoeData;
  if (typeof id === "string") {
    parsedId = parseInt(id);
    shoeData = shoes.find((item) => item.id === parsedId);
  }

  if (!shoeData) {
    return <div>상품을 찾을수없음</div>;
  }

  const imageId = shoeData.id + 1;

  return (
    <div
      className={cn(
        "transition-opacity duration-500 ease-in-out",
        fade ? "opacity-100" : "opacity-0"
      )}
    >
      {isAlertModal && (
        <div className="w-full py-5 m-2 bg-amber-200 text-amber-500 ">
          {modalCount}초이내 구매시 할인
        </div>
      )}

      <div className="md:flex justify-between items-center">
        <Btn color="blue">버튼</Btn>
        <Btn color="red">버튼</Btn>
        {count}
        <button
          className="bg-amber-300 px-4 py-2"
          onClick={() => {
            setCount((prev) => prev + 1);
          }}
        >
          +
        </button>
        <div>
          <img
            src={`https://codingapple1.github.io/shop/shoes${imageId}.jpg`}
            width="100%"
          />
        </div>
        <div className="w-full">
          <input
            className="bg-[#e4e4e4]"
            type="text"
            onChange={(e) => {
              setInput(e.target.value);
            }}
            value={input}
          />
          <h4 className="pt-5">{shoeData.title}</h4>
          <p>{shoeData.content}</p>
          <p>{shoeData.price.toLocaleString()}</p>
          <button
            onClick={() => {
              dispatch(
                addCartItem({
                  id: shoeData.id,
                  name: shoeData.title,
                  count: 1,
                })
              );
            }}
            className="px-3 py-2 bg-red-400 text-white rounded-[5px]"
          >
            주문하기
          </button>
        </div>
      </div>
      {재고}

      <TabUi />
    </div>
  );
};

export default Detail;
