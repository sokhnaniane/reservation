"use client";
import { useState } from "react";
import { creerReservation } from "./actions";
export default function Home() {
  const [choix, setChoix] = useState("rien");
  const [date, setDate] = useState("rien");
  const heures = ["10:00", "11:00", "14:00"];
  const [heure, setHeure] = useState("rien");
  const [email, setEmail] = useState("rien");
  
  async function reserver() {
  const aujourdhui = new Date().toISOString().split("T")[0];

  if (choix === "rien" || date === "rien" || heure === "rien") {
    alert("Veuillez choisir un service, une date et une heure.");
  } else if (date < aujourdhui) {
    alert("Veuillez choisir une date valide.");
  } else {
    const message = await creerReservation(choix, date, heure, email);
    alert(message);
  }
}
 

  
  const services = ["Salons", "Coachs", "Salles", "Terrains"];

  return (
    <main className="min-h-screen bg-gray-100 p-8">
  <div className="max-w-md mx-auto bg-white text-gray-900 rounded-xl shadow p-6">

      <h1 className="text-3xl font-bold">Système de réservation</h1>
      <ul className="flex flex-wrap gap-2 my-4">
        {services.map((service) => (
          <li
            className={`cursor-pointer border rounded px-4 py-2 ${choix === service ? "bg-blue-600 text-white" : "hover:bg-blue-100"}`}
            onClick={() => setChoix(service)}

            key={service}
          >
            {service}

          </li>
        ))}
      </ul>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      
     <ul className="flex flex-wrap gap-2 my-4">
        {heures.map((h) => (
          <li
            key={h}
           className={`cursor-pointer border rounded px-4 py-2 ${heure === h ? "bg-blue-600 text-white" : "hover:bg-blue-100"}`}
            onClick={() => setHeure(h)}
          >
            {h}
          </li>
        ))}
      </ul>
      
      <input
  type="email"
  placeholder="Votre e-mail"
  className="border rounded p-2"
  onChange={(e) => setEmail(e.target.value)}
/>
<button className="text-white bg-blue-600 rounded px-4 py-2 my-4 w-full" onClick={reserver}>Reservation</button>

    </div>
    </main>
  );
}