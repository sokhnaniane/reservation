# Système de réservation

Application de réservation de créneaux pour des salons, coachs, salles et terrains.

## Fonctionnalités
- Choix d'un service, d'une date et d'une heure
- Refus d'un créneau déjà réservé
- E-mail de confirmation après l'enregistrement

## Technologies
Next.js, Prisma, PostgreSQL, Resend

## Lancer le projet
1. npm install
2. Créer un fichier .env avec DATABASE_URL et RESEND_API_KEY
3. npx prisma migrate dev
4. npx prisma generate
5. npm run dev