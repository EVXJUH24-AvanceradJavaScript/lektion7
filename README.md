---
author: Lektion 7
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 7

## Agenda

1. Frågor och repetition
2. Introduktion till React Router
3. Fortsättning projektbygge
4. Eget arbete med handledning

---

# Fråga

Räcker useContext för detta ändamål (VG krav för individuella uppgiften):
Använda global states med valfritt bibliotek (e.g. Zustand)

# Svar

Nej. Ett 3rd party bibliotek måste installeras, exempelvis Zustand.

---

# Fråga

I ett dokument nämns användning av useEffect men i exemplet ser jag inte några dependencies (inte ens en enkel `[]`):

```
useEffect(() => {
  fetch("https:jsonplaceholder.typicode.com/comments")
    .then((response) => response.json())
    .then(setData);
});
```

Måste man inte ha det för att useEffect skall fungera?

# Svar

Dependencies skall finnas med, även om den är tom. Det är bara jag som har missat att skriva med dem.

---

# Fråga

Finns det tillfällen till feedback, ifall ja, när är de isåfall?

# Svar

Nästa vecka kör vi feedback! Jag hade glömt att skriva ned det på Omniway.
