import { useRoutes } from "react-router-dom";
import "./App.css";
import { Suspense, useState } from "react";
import mockData, { type MockDataType } from "./mock/mockData";
import getRoutesDefinition from "./routes/routes";
import { Context1 } from "./context/Context1";
import useLike from "./hooks/useLike";
import useFetch from "./hooks/useFetch";
function App() {
  const [shoes, setShoes] = useState<MockDataType[]>(mockData);
  const routesWithProps = getRoutesDefinition({ shoes, setShoes });
  const element = useRoutes(routesWithProps);

  const [재고] = useState<number[]>([10, 11, 12]);

  const [like, addLike] = useLike();

  const data = useFetch();

  return (
    <div className="App">
      <Suspense fallback={<div>로딩중임</div>}>
        <Context1.Provider value={재고}>{element}</Context1.Provider>
      </Suspense>
      {like} <span onClick={addLike}>개</span>
      <p>{data}</p>
      {/* <Routes>
        {ROUTES.map((route) => (
          <Route key={route.path} {...route} />
        ))}
        <Route path="/event" element={}>
          <Route path="one" element={} />
          <Route path="two" />
        </Route>
      </Routes> */}
    </div>
  );
}

export default App;
