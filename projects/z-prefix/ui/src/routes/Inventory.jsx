import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Inventory() {
  const [data, setData] = useState();
  const navigate = useNavigate();
  useEffect(() => {
    fetch("http://localhost:3000/inventory")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div className="Inventory">
      <table>
        <thead>
          <tr>
            <th>UserID</th>
            <th>Item</th>
            <th>Description</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {data &&
            data.map((items) => (
              <tr key={items.id ?? `${items.managerId} ${items.item_name}`}>
                <td>{items.managerId}</td>
                <td
                  onClick={() =>
                    navigate(
                      `/inventory/items/${encodeURIComponent(items.item_name)}`
                    )
                  }
                  style={{ cursor: "pointer", textDecoration: "underline" }}
                >
                  {items.item_name}
                </td>
                <td>{items.description}</td>
                <td>{items.quantity}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
