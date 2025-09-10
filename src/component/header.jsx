import UnitsDropdown from "./unitsDropdown";
import logo from "/logo.svg";

function Header() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <img src={logo} alt="logo" />
      </div>

      <UnitsDropdown />
    </div>
  );
}

export default Header;
