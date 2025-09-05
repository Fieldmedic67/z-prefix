import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ItemDetails() {
  const { item_name } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/inventory/items/${item_name}`)
      .then((res) => res.json())
      .then((data) => setItem(data));
  }, [item_name]);

  if (!item) return <div style={{ padding: 16 }}>Loading…</div>;

  return (
    <div style={{ padding: 16, maxWidth: 800, margin: "0 auto" }}>
      <h2 style={{ marginTop: 12 }}>{item.item_name}</h2>
      <p>
        <b>Description:</b> {item.description}
      </p>
      <p>
        <b>Type:</b> {item.type}
      </p>
      <p>
        <b>Quantity:</b> {item.quantity}
      </p>
      <p>
        <b>Manager:</b> {item.managerId}
      </p>
    </div>
  );
}
