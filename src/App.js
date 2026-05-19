import { useState } from "react";
import { FaPlus, FaShoppingCart } from "react-icons/fa";

/* ================= FULL MENU ================= */

const MENU = {
  "مشوي الشامي": [
    { name: "ربع فرخه مشويه صدر", price: 140 },
    { name: "ربع فرخه مشويه ورك", price: 115 },
    { name: "نص فرخه مشويه وركين", price: 200 },
    { name: "نص فرخه مشويه بدون رز", price: 200 },
    { name: "نص فرخه مشويه مع الرز", price: 215 },
  ],

  "شاورما الشامي": [
    { name: "شاورما صاج فراخ وسط", price: 70 },
    { name: "شاورما صاج فراخ كبير", price: 85 },
    { name: "شاورما فينو فراخ وسط", price: 80 },
    { name: "شاورما فينو فراخ كبير", price: 90 },
    { name: "شاورما لحم وسط", price: 90 },
    { name: "شاورما لحم كبير", price: 110 },
    { name: "وجبة شاورما عربي فراخ", price: 120 },
    { name: "وجبة شاورما عربي لحم", price: 140 },
    { name: "وجبة شاورما عائلي فراخ صغير", price: 225 },
    { name: "وجبة شاورما عائلي فراخ وسط", price: 330 },
    { name: "وجبة شاورما عائلي فراخ كبير", price: 420 },
    { name: "وجبة شاورما فرط فراخ", price: 140 },
    { name: "وجبة شاورما فرط لحم", price: 215 },
    { name: "وجبة فته شاورما فراخ وسط", price: 95 },
    { name: "وجبة فته شاورما فراخ كبير", price: 120 },
    { name: "وجبة فته شاورما لحم وسط", price: 130 },
    { name: "وجبة فته شاورما لحم كبير", price: 170 },
    { name: "وجبة ماريا", price: 130 },
    { name: "وجبة فته شاورما ميكس وسط", price: 120 },
    { name: "وجبة فته شاورما ميكس كبير", price: 145 },
    { name: "وجبة شاورما فرط ميكس", price: 195 },
    { name: "نص كيلو شاورما فرط فراخ", price: 315 },
  ],

  "ساندوتشات الشامي": [
    { name: "كرسبي وسط", price: 75 },
    { name: "كرسبي كبير", price: 95 },
    { name: "سبايسي وسط", price: 75 },
    { name: "سبايسي كبير", price: 95 },
    { name: "زنجر وسط", price: 75 },
    { name: "زنجر كبير", price: 95 },
    { name: "فرانشيسكو وسط", price: 90 },
    { name: "فرانشيسكو كبير", price: 110 },
    { name: "شيش طاووق وسط", price: 75 },
    { name: "شيش طاووق كبير", price: 95 },
    { name: "فاهيتا دجاج وسط", price: 90 },
    { name: "فاهيتا دجاج كبير", price: 110 },
    { name: "بطاطس فرنساوي وسط", price: 35 },
    { name: "بطاطس فرنساوي كبير", price: 40 },
    { name: "بطاطس بالجبنة وسط", price: 45 },
    { name: "بطاطس بالجبنة كبير", price: 50 },
    { name: "ساندوتش كفتة لحم", price: 90 },
    { name: "ساندوتش كباب", price: 110 },
    { name: "ساندوتش كفتة فراخ", price: 80 },
    { name: "ساندوتش كبدة اسكندراني", price: 80 },
  ],

  "برجر الشامي": [
    { name: "برجر لحم بدون جبنة", price: 100 },
    { name: "برجر لحم مع الجبنة", price: 110 },
    { name: "تشكن كلاسيك قطعة", price: 95 },
    { name: "تشكن كلاسيك قطعتين", price: 140 },
    { name: "تشكن كلاسيك 3 قطع", price: 200 },
    { name: "تشكن تشيز قطعة", price: 110 },
    { name: "تشكن تشيز قطعتين", price: 155 },
    { name: "تشكن تشيز 3 قطع", price: 230 },
  ],
};

export default function App() {
  const [active, setActive] = useState("مشوي الشامي");
  const [cart, setCart] = useState([]);
  const [openCart, setOpenCart] = useState(false);
  const [checkout, setCheckout] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [type, setType] = useState("");

  const total = cart.reduce((a, b) => a + b.price, 0);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeItem = (i) => {
    const newCart = [...cart];
    newCart.splice(i, 1);
    setCart(newCart);
  };

  const clearOrder = () => {
    setCart([]);
    setCheckout(false);
    setName("");
    setPhone("");
    setAddress("");
    setType("");
  };

  const sendOrder = () => {
    if (!name || !phone) return alert("اكتب الاسم والرقم");

    const items = cart.map(i => `- ${i.name} (${i.price})`).join("\n");

    const msg = `
🍔 طلب جديد - مطعم الشامي

👤 ${name}
📞 ${phone}
📍 ${type === "delivery" ? address : "استلام من الفرع"}

🚚 ${type === "delivery" ? "دليفري (1:45)" : "استلام (30 دقيقة)"}

🛒 الطلب:
${items}

💰 الإجمالي: ${total}
`;

    window.open(
      `https://wa.me/201000000000?text=${encodeURIComponent(msg)}`
    );
  };

  return (
    <div style={page}>

      {/* HERO */}
      <div style={hero}>
        <h1>🍗 مطعم الشامي</h1>
        <p>منصة طلبات كاملة 🔥</p>

        <button style={cartBtn} onClick={() => setOpenCart(true)}>
          <FaShoppingCart /> السلة ({cart.length})
        </button>
      </div>

      {/* MENU TABS */}
      <div style={tabs}>
        {Object.keys(MENU).map(k => (
          <button
            key={k}
            style={{
              ...tab,
              background: active === k ? "#ff7b00" : "#fff",
              color: active === k ? "#fff" : "#000",
            }}
            onClick={() => setActive(k)}
          >
            {k}
          </button>
        ))}
      </div>

      {/* MENU ITEMS */}
      <div style={grid}>
        {MENU[active].map((item, i) => (
          <div key={i} style={card}>
            <h3>{item.name}</h3>
            <p>{item.price} جنيه</p>

            <button style={btn} onClick={() => addToCart(item)}>
              <FaPlus /> أضف
            </button>
          </div>
        ))}
      </div>

      {/* CART */}
      {openCart && (
        <div style={drawer}>
          <h2>🛒 السلة</h2>

          {cart.map((c, i) => (
            <div key={i} style={row}>
              {c.name}
              <span onClick={() => removeItem(i)}>❌</span>
            </div>
          ))}

          <h3>الإجمالي: {total}</h3>

          <button style={orderBtn} onClick={() => {
            setCheckout(true);
            setOpenCart(false);
          }}>
            إتمام الطلب
          </button>
        </div>
      )}

      {/* CHECKOUT */}
      {checkout && (
        <div style={overlay} onClick={() => setCheckout(false)}>
          <div style={modal} onClick={e => e.stopPropagation()}>

            <h2>إتمام الطلب</h2>

            <button onClick={() => setType("delivery")}>🚚 دليفري</button>
            <button onClick={() => setType("pickup")}>🏪 استلام</button>

            <input placeholder="الاسم" onChange={e => setName(e.target.value)} />
            <input placeholder="الرقم" onChange={e => setPhone(e.target.value)} />

            {type === "delivery" && (
              <input placeholder="العنوان" onChange={e => setAddress(e.target.value)} />
            )}

            <button style={sendBtn} onClick={sendOrder}>
              تأكيد الطلب
            </button>

            <button style={cancelBtn} onClick={clearOrder}>
              إلغاء الطلب
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

/* ================= STYLE ================= */

const page = {
  fontFamily: "sans-serif",
  direction: "rtl",
  background: "#0b1220",
  minHeight: "100vh",
  color: "#fff",
};

const hero = {
  textAlign: "center",
  padding: 30,
  background: "linear-gradient(135deg,#ff7b00,#ff2d55)",
  borderBottomLeftRadius: 30,
  borderBottomRightRadius: 30,
};

const cartBtn = {
  marginTop: 10,
  padding: 10,
  border: "none",
  borderRadius: 10,
};

const tabs = {
  display: "flex",
  gap: 10,
  justifyContent: "center",
  marginTop: 15,
  flexWrap: "wrap",
};

const tab = {
  padding: 10,
  borderRadius: 20,
  border: "none",
  cursor: "pointer",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
  gap: 15,
  padding: 20,
};

const card = {
  background: "#111827",
  padding: 15,
  borderRadius: 15,
  textAlign: "center",
};

const btn = {
  marginTop: 10,
  background: "#ff7b00",
  border: "none",
  padding: 8,
  borderRadius: 10,
  color: "#fff",
};

const drawer = {
  position: "fixed",
  right: 0,
  top: 0,
  width: 280,
  height: "100%",
  background: "#0f172a",
  padding: 20,
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginTop: 10,
};

const orderBtn = {
  width: "100%",
  padding: 12,
  background: "green",
  border: "none",
  borderRadius: 10,
  color: "#fff",
  marginTop: 10,
};

const overlay = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modal = {
  background: "#fff",
  color: "#000",
  padding: 20,
  borderRadius: 15,
  width: 300,
};

const sendBtn = {
  marginTop: 10,
  background: "#ff7b00",
  color: "#fff",
  border: "none",
  padding: 10,
  borderRadius: 10,
};

const cancelBtn = {
  marginTop: 10,
  background: "red",
  color: "#fff",
  border: "none",
  padding: 10,
  borderRadius: 10,
  width: "100%",
};