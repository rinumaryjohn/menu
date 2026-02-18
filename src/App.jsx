import { useState } from "react";
import menu from "./data";
import Menu from "./Menu";
import Title from "./Title";
import Categories from "./Categories";
const App = () => {
  const [menuArr, setMenuArr] = useState(menu);
  const categories = new Set();
  menu.map((item) => {
    categories.add(item.category);
  });
  const allCategories = ["All", ...categories];
  // const [menuCats, setMenuCats] = useState(allCategories);

  const filterItems = (category) => {
    if (category == "All") setMenuArr(menu);
    else setMenuArr(menu.filter((me) => me.category == category));
  };
  return (
    <main>
      <section className="menu">
        <Title text="our menu" />
        <Categories
          menuCategories={allCategories}
          filterItems={filterItems}
        ></Categories>
        <Menu items={menuArr}></Menu>
      </section>
    </main>
  );
};
export default App;
