import { Outlet } from "react-router-dom";
import Main from "../pages/Main";
import type { MockDataType } from "../mock/mockData";
import { lazy, type Dispatch, type SetStateAction } from "react";
import Nav from "../components/Nav";
const Detail = lazy(() => import("../pages/Detail"));
const Cart = lazy(() => import("../pages/Cart"));

import Watched from "../components/Watched";

export type RouteProps = {
  shoes: MockDataType[];
  setShoes: Dispatch<SetStateAction<MockDataType[]>>;
};

const getRoutesDefinition = ({ shoes, setShoes }: RouteProps) => {
  return [
    {
      path: "/",
      element: (
        <>
          <Nav />
          <Watched />
          <Outlet />
        </>
      ),
      children: [
        {
          index: true,
          element: <Main shoes={shoes} setShoes={setShoes} />,
        },
        {
          path: "detail/:id",
          element: <Detail shoes={shoes} setShoes={setShoes} />,
        },
        {
          path: "about",
          element: <div>어바웃페이지임</div>,
        },
        {
          path: "event",
          element: (
            <>
              <div>오늘의 이벤트</div>
              <Outlet />
            </>
          ),
          children: [
            {
              path: "one",
              element: <div>첫 주문시 양배추즙 서비스</div>,
            },
            {
              path: "two",
              element: <div>생일기념 쿠폰받기</div>,
            },
          ],
        },
        {
          path: "cart",
          element: <Cart />,
        },
        {
          path: "*",
          element: <div>404 에러임.</div>,
        },
      ],
    },
  ];
};

export default getRoutesDefinition;
