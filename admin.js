const SUPABASE_URL = "https://eujsocnmemvscanylnyr.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV1anNvY25tZW12c2NhbnlsbnlyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk1NTEwOTUsImV4cCI6MjA5NTEyNzA5NX0._PfIt0R3zJsDsVS9GTh0vX2DjsfRBAPrxwbWU2p9-4E";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

async function loadOrders() {
  const table = document.getElementById("ordersTable");
  const status = document.getElementById("status");

  status.innerText = "Loading orders...";

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  // ❌ Handle errors
  if (error) {
    console.error(error);
    status.innerHTML = `<span class="error">Error: ${error.message}</span>`;
    return;
  }

  // ❌ Handle empty or invalid response
  if (!Array.isArray(data)) {
    status.innerHTML = `<span class="error">Invalid response from server</span>`;
    return;
  }

  if (data.length === 0) {
    status.innerHTML = `<span class="empty">No orders found</span>`;
    table.innerHTML = "";
    return;
  }

  status.innerText = "";

  // ✅ Render rows safely
  table.innerHTML = data.map(order => `
    <tr>
      <td>${order.customer_name ?? "N/A"}</td>
      <td>${order.product ?? order.item ?? "N/A"}</td>
      <td>${order.quantity ?? "0"}</td>
    </tr>
  `).join("");
}

loadOrders();