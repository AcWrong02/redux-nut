import { useCallback } from "react";
import { useDispatch, useSelector } from "../react-redux-nut";
// import { useSelector, useDispatch } from "react-redux";

export default function ReactReduxHookPage(props) {
  const count = useSelector(({ count }) => count);

  const dispatch = useDispatch();

  const add = useCallback(() => {
    dispatch({ type: "ADD" });
  }, [dispatch]);

  return (
    <div>
      <h3>ReactReduxHookPage</h3>

      <button onClick={add}>{count}</button>
    </div>
  );
}
