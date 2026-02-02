import ReduxPage from "./pages/ReduxPage";
import ReactReduxHookPage from "./pages/ReactReduxHookPage";
import { Provider } from "./react-redux-nut";
import store from "./store";

export default function App() {
  return (
    <Provider store={store}>
      <div>
        <ReduxPage />
        <ReactReduxHookPage />
      </div>
    </Provider>
  );
}