import { auth, db } from "./firebase-config.js";
import { collection, onSnapshot, query, where } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

let stopListening = null;

onAuthStateChanged(auth, user => {
  if (stopListening) {
    stopListening();
    stopListening = null;
  }
  if (!user) return;

  const stopItems = onSnapshot(collection(db, "items"), snapshot => {
    const count = snapshot.docs.reduce((total, itemDoc) => {
      const item = itemDoc.data();
      const quantity = Number(item.quantity) || 0;
      const configuredLevel = Number(item.reorderLevel);
      const reorderLevel = Number.isInteger(configuredLevel) && configuredLevel >= 0 ? configuredLevel : 10;
      return total + (quantity === 0 || quantity <= reorderLevel ? 1 : 0);
    }, 0);

    document.querySelectorAll("[data-restock-count]").forEach(badge => {
      badge.textContent = count > 99 ? "99+" : String(count);
      badge.setAttribute("aria-label", `${count} restock alert${count === 1 ? "" : "s"}`);
      badge.title = `${count} item${count === 1 ? "" : "s"} need restocking`;
    });
  }, error => {
    console.error("Could not load restock alert count:", error);
  });
  const stopRequests = onSnapshot(query(collection(db, "borrowRequests"), where("status", "==", "pending")), snapshot => {
    document.querySelectorAll("[data-borrow-request-count]").forEach(badge => {
      badge.textContent = snapshot.size > 99 ? "99+" : String(snapshot.size);
      badge.setAttribute("aria-label", `${snapshot.size} pending borrow request${snapshot.size === 1 ? "" : "s"}`);
      badge.title = `${snapshot.size} pending request${snapshot.size === 1 ? "" : "s"}`;
    });
  }, error => console.error("Could not load borrow request count:", error));
  stopListening = () => { stopItems(); stopRequests(); };
});
