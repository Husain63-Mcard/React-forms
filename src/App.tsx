// import { useState } from "react";
import { useState } from "react";
import "./App.css";
import Form from "./Form";
import Table from "./Table";
import ExpenseFilter from "./ExpenseFilter";

function App() {
  const [selectedCat, setSelectedCat] = useState("");
  const [list, setList] = useState([
    {
      id: 1,
      description: "  Phone",
      amount: 10,
      category: "Utilities",
    },
    {
      id: 2,
      description: "Lenovo",
      amount: 10,
      category: "Utilities",
    },
    {
      id: 3,
      description: "Bags",
      amount: 10,
      category: "Utilities",
    },
  ]);
  const VisibleCat = selectedCat
    ? list.filter((e) => e.category === selectedCat)
    : list;
  return (
    <>
      <h1 className="text-secondry">Welcome</h1>
      <Form
        onSubmit={(expense) =>
          setList([...list, { ...expense, id: list.length + 1 }])
        }
      />
      <div className="mb-3">
        <ExpenseFilter
          onSelectCategories={(category) => setSelectedCat(category)}
        />
      </div>
      <Table
        expenses={VisibleCat}
        onDelete={(id) => setList(list.filter((e) => e.id !== id))}
      />
    </>
  );
}

export default App;
