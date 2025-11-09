import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { deleteCartItem, increaseCount } from "../store/cartSlice";
import { changeUser } from "../store/userSlice";

export interface RootState {
  cart: CartItemType[];
  user: UserInfoType[];
  watchSlice: WatchType[];
}
type WatchType = {
  id: number;
  title: string;
  img: string;
};

type CartItemType = {
  id: number;
  name: string;
  count: number;
};

type UserInfoType = {
  id: number;
  name: string;
  age: number;
};
const Cart = () => {
  const { cartItem, user } = useSelector(
    (state: RootState) => ({
      cartItem: state.cart,
      user: state.user,
    }),
    shallowEqual
  );

  const dispatch = useDispatch();

  return (
    <>
      <h2>안녕하세요 {user[0]?.name ?? "고객"}님</h2>
      <h2>나이 : {user[0]?.age ?? "..."}</h2>
      <button
        className="text-blue-500 hover:text-blue-700"
        onClick={() => {
          dispatch(changeUser(100));
        }}
      >
        나이증가
      </button>

      {cartItem.length === 0 ? (
        <div>장바구니 상품이 없습니다.</div>
      ) : (
        <div className="w-full mt-25 max-w-[1200px] mx-auto border border-gray-300  overflow-hidden shadow-md">
          <div className="flex bg-gray-100 border-b border-gray-300 font-semibold text-gray-700">
            <div className="p-3 w-3/12 text-sm">#</div>
            <div className="p-3 w-3/12">상품명</div>
            <div className="p-3 w-3/12 text-center">수량</div>
            <div className="p-3 w-3/12 text-center">변경하기</div>
          </div>

          {cartItem.map(({ id, name, count }: CartItemType) => (
            <div
              key={id}
              className="flex border-b border-gray-200 hover:bg-gray-50"
            >
              <div className="p-5 w-3/12 text-sm">{id}</div>
              <div className="p-5 w-3/12 text-sm">{name}</div>
              <div className="p-5 w-3/12 text-center text-sm">
                <input
                  type="number"
                  value={count}
                  readOnly={true}
                  className="w-10 border rounded text-right"
                />
              </div>
              <div className="p-5 w-3/12 text-center text-sm space-x-10">
                <button
                  onClick={() => {
                    dispatch(increaseCount(id));
                  }}
                  className="text-blue-500 hover:text-blue-700"
                >
                  수량 변경
                </button>
                <button
                  className="text-blue-500 hover:text-blue-700"
                  onClick={() => dispatch(deleteCartItem(id))}
                >
                  삭제
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Cart;
