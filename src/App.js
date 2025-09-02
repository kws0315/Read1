import React from "react";
/*import { BrowserRouter as Router, Routers, Route } from "react-router-dom";*/
import Layout from "./pages/Layout"

// 상세 페이지 Components
/*
import Main from "./components/Main";
import Mypage from "./components/Mypage";
import Community from "./components/Community";
import History from "./components/History";
import Backtesting from "./components/Backtesting";
*/
function App() {
  return (
      <Layout />
    /*<Router>
        <Layout>
            <Routers>
                <Route path="/backtest/main" element={<Main />} />
                <Route path="/backtest/Community" element={<Community />} />
                <Route path="/backtest/History" element={<History />} />
                <Route path="/backtest/mypage/:userId" element={<Mypage />} />
                <Route path="/backtest/backtestings" element={<Backtesting />} />
            </Routers>
        </Layout>
    </Router>*/
  );
}

export default App;
