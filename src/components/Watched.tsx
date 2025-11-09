import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../pages/Cart";
import { deleteWatch } from "../store/watchSlice";

const Watched = () => {
  const watch = useSelector((state: RootState) => state.watchSlice);
  const dispatch = useDispatch();

  return (
    <div className="fixed right-2 top-1/2 translate-y-[-50%]">
      {watch.length !== 0 && (
        <div className="w-[120px] bg-white border rounded-lg shadow-lg p-2">
          <h2 className="text-center font-semibold mb-2">최근 본 상품</h2>
          <ul className="space-y-2">
            {watch.map((item) => (
              <li key={item.id}>
                <Link to={`/detail/${item.id}`}>
                  <div className="flex flex-col items-center">
                    <img
                      src={item.img}
                      alt=""
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <span className="text-xs text-center mt-1">
                      {item.title}
                    </span>
                  </div>
                </Link>
                <button
                  onClick={() => {
                    dispatch(deleteWatch(item.id));
                  }}
                >
                  x
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
export default Watched;
