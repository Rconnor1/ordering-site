const SUPABASE_URL = "https://eujsocnmemvscanylnyr.supabase.co";
const SUPABASE_KEY = "sb_publishable_WQx_q9d_B9k0z108m6w2KA_R3BnTHNx";

async function submitOrder() {

  const customer_name = document.getElementById("name").value;
  const item = document.getElementById("item").value;
  const quantity = document.getElementById("quantity").value;

  const response = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
    method: "POST",
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      "Prefer": "return=minimal"
    },
    body: JSON.stringify({
      customer_name,
      item,
      quantity
    })
  });

  document.getElementById("message").innerText =
    response.ok ? "Order placed!" : "Error placing order";
}