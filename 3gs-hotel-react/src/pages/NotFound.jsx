import { Link } from "react-router";
import { PageHero } from "../components/ui.jsx";

export default function NotFound() {
  return (
    <>
      <PageHero note="Page not found" title="This path doesn't lead anywhere." image="garden-palms" alt="" lede="The page may have moved. Head back to the start, or see the menu." />
      <section className="sec"><div className="wrap" style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Link className="btn btn-ink" to="/">Back to the home page</Link>
        <Link className="btn btn-line" to="/menu">See the menu</Link>
      </div></section>
    </>
  );
}
