import { useState } from "react";
import Counter from "./components/Counter";
import Toggle from "./components/Toggle";
import TextColor from "./components/TextColor";
import ThemeSwitch from "./components/ThemeSwitch";
import LivePreview from "./components/LivePreview";
import PasswordToggle from "./components/PasswordToggle";
import Todo from "./components/Todo";
import Cart from "./components/Cart";
import ListRender from "./components/ListRender";
import SearchList from "./components/SearchList";
import FilterCategory from "./components/FilterCategory";
import Marksheet from "./components/Marksheet";
import Calculator from "./components/Calculator";
import Auth from "./components/Auth";
import OTP from "./components/OTP";

function App() {
  const [page, setPage] = useState("");

  const renderComponent = () => {
    switch (page) {
      case "counter": return <Counter />;
      case "toggle": return <Toggle />;
      case "textcolor": return <TextColor />;
      case "theme": return <ThemeSwitch />;
      case "preview": return <LivePreview />;
      case "password": return <PasswordToggle />;
      case "todo": return <Todo />;
      case "cart": return <Cart />;
      case "list": return <ListRender />;
      case "search": return <SearchList />;
      case "filter": return <FilterCategory />;
      case "marksheet": return <Marksheet />;
      case "calculator": return <Calculator />;
      case "auth": return <Auth />;
      case "otp": return <OTP />;
      default:
        return (
          <div className="text-center text-muted mt-5">
            <h5>Select a program to start practicing 🚀</h5>
          </div>
        );
    }
  };

  const btnClass = (name) =>
    `btn ${page === name ? "btn-success" : "btn-outline-primary"} btn-sm`;

  return (
    <div className="container py-4">

      {/* Header */}
      <div className="card shadow-sm mb-4">
        <div className="card-body text-center bg-primary text-white rounded">
          <h2 className="mb-1">React useState Practice Lab</h2>
          <p className="mb-0">Learn by building • Click a program to practice</p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h6 className="text-muted mb-3">Practice Programs</h6>

          <div className="d-flex flex-wrap gap-2 justify-content-center">
            <button className={btnClass("counter")} onClick={() => setPage("counter")}>Counter</button>
            <button className={btnClass("toggle")} onClick={() => setPage("toggle")}>Toggle</button>
            <button className={btnClass("textcolor")} onClick={() => setPage("textcolor")}>Text Color</button>
            <button className={btnClass("theme")} onClick={() => setPage("theme")}>Theme</button>
            <button className={btnClass("preview")} onClick={() => setPage("preview")}>Live Preview</button>
            <button className={btnClass("password")} onClick={() => setPage("password")}>Password</button>
            <button className={btnClass("todo")} onClick={() => setPage("todo")}>Todo</button>
            <button className={btnClass("cart")} onClick={() => setPage("cart")}>Cart</button>
            <button className={btnClass("list")} onClick={() => setPage("list")}>List</button>
            <button className={btnClass("search")} onClick={() => setPage("search")}>Search</button>
            <button className={btnClass("filter")} onClick={() => setPage("filter")}>Filter</button>
            <button className={btnClass("marksheet")} onClick={() => setPage("marksheet")}>Marksheet</button>
            <button className={btnClass("calculator")} onClick={() => setPage("calculator")}>Calculator</button>
            <button className={btnClass("auth")} onClick={() => setPage("auth")}>Auth</button>
            <button className={btnClass("otp")} onClick={() => setPage("otp")}>OTP</button>
          </div>
        </div>
      </div>

      {/* Program Display Area */}
      <div className="card shadow-sm">
        <div className="card-body">
          {renderComponent()}
        </div>
      </div>

    </div>
  );
}

export default App;
