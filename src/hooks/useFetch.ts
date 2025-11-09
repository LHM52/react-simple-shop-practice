import axios from "axios";
import { useEffect, useState } from "react";

const useFetch = (): string => {
  const [data, setData] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/userName.json");
        setData(res.data);
      } catch {
        console.log("오류남 ㅅㄱ");
      }
    };
    fetchData();
  }, []);
  return data;
};

export default useFetch;
