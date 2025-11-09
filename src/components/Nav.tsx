import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";

const Nav = () => {
  const location = useLocation();

  const result = useQuery({
    queryKey: ["getName"],
    queryFn: async () => {
      try {
        const res = await axios.get(
          "https://codingapple1.github.io/userdata.json"
        );
        return res.data;
      } catch {
        console.log("실패함 ㅅㄱ");
      }
    },
  });
  return (
    <div className="bg-[#242424] w-full text-white">
      <div className="flex justify-between items-center h-[50px] max-w-3xl mx-auto pl-5 md:max-w-[1200px] md:pl-0">
        <ul className="flex items-center gap-10">
          <li className="font-bold text-[1.1rem]">쇼핑몰</li>

          <li>
            <Link
              to="/"
              className={
                location.pathname === "/"
                  ? "text-white font-semibold border-b-2 border-white pb-0.5"
                  : "text-[#bebebe]"
              }
            >
              홈
            </Link>
          </li>

          <li>
            <Link
              to="/products"
              className={
                location.pathname.startsWith("/products")
                  ? "text-white font-semibold border-b-2 border-white pb-0.5"
                  : "text-[#bebebe]"
              }
            >
              제품
            </Link>
          </li>

          <li>
            <Link
              to="/cart"
              className={
                location.pathname.startsWith("/cart")
                  ? "text-white font-semibold border-b-2 border-white pb-0.5"
                  : "text-[#bebebe]"
              }
            >
              장바구니
            </Link>
          </li>

          <li>
            <Link
              to="/mypage"
              className={
                location.pathname.startsWith("/mypage")
                  ? "text-white font-semibold border-b-2 border-white pb-0.5"
                  : "text-[#bebebe]"
              }
            >
              내 정보
            </Link>
          </li>
        </ul>
        <div>{result?.data?.name}</div>
      </div>
    </div>
  );
};

export default Nav;
