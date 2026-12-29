"use server";

import { prisma } from "../lib/prisma";
import { Prisma } from "./generated/prisma/client";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function creerReservation(service: string, date: string, heure: string, email: string) {
  const aujourdhui = new Date().toISOString().split("T")[0];

if (date < aujourdhui) {
  return "Veuillez choisir une date valide.";
}
  try {
    await prisma.booking.create({ data: { service, date, heure } });
    const { error } = await resend.emails.send({
  from: "onboarding@resend.dev",
  to: email,
  subject: "Confirmation de réservation",
  text: service + ", le " + date + " à " + heure,
});
if (error) {
  return "Réservation enregistrée, mais l'e-mail n'est pas parti.";
}
    return "Reservation confirmée: " + service + ", le " + date + " à " + heure;
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") {
      return "Ce créneau est déjà pris.";
    }
    return "Erreur, réessayez.";
  }
}