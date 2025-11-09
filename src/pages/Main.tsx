import type { RouteProps } from "../routes/routes";

import Products from "../components/Products";
import axios from "axios";
import { useState } from "react";

const Main = ({ shoes, setShoes }: RouteProps) => {
  const [isLastPage, setIsLastPage] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [requestCount, setRequestCount] = useState(2);

  const API_URL = `https://codingapple1.github.io/shop/data${requestCount}.json`;

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get(API_URL);
      if (requestCount === 2) {
        setRequestCount((prev) => prev + 1);
      }
      if (requestCount === 3) {
        setIsLastPage(true);
      }
      setShoes((prevShoes) => [...prevShoes, ...res.data]);
    } catch {
      console.log("실패함 ㅅㄱ");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <img
        src="../public/bg.png"
        className="h-[300px] w-full object-cover"
        alt="이미지"
      />
      <button
        onClick={() => {
          if (setShoes) {
            const 정렬 = [...shoes];
            정렬.sort((a, b) => {
              return a.title.localeCompare(b.title, "ko");
            });
            setShoes(정렬);
          }
        }}
        className="px-5 py-2 bg-blue-300 rounded-2xl text-white"
      >
        정렬
      </button>
      <Products shoes={shoes} />
      {isLoading && <div>로딩중임</div>}
      {!isLastPage && (
        <button
          onClick={() => {
            fetchData();
          }}
          className="px-5 py-2 bg-blue-300 rounded-2xl text-white"
        >
          요청
        </button>
      )}
    </>
  );
};

export default Main;
