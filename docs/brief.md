# HabitsDaily

## The problem

People who sit at a desk all day often forget to drink enough water and forget whether they have taken their medicines. Paper notes and memory are not reliable on a busy day. They need one simple place to see what they have done today and what is still left.

## Who it is for

Mark, 45, an office worker. He works long hours at a computer, often realises at 5pm that he has only had one glass of water, and sometimes cannot remember if he took his morning medicine.

## Main features

1. **Water counter:** tap a button to add one glass, or undo a mistake.
2. **Custom water goal:** Mark sets his own daily number of glasses (between 1 and 20).
3. **My medicines list:** Mark types in his own medicine names and a time of day (morning, afternoon or evening), or picks from a short list of common examples.
4. **Tick off medicines:** Mark ticks each medicine when he takes it. The ticks reset every new day.
5. **Today summary:** one screen showing "5 of 8 glasses" and "2 of 3 medicines taken", plus a message when everything is done.

## Not included

- Doses or amounts ("take 2 tablets"), dose calculations, or advice on how much water to drink
- Checking whether medicines are safe together, or any diagnosis or treatment advice
- Phone notifications or alarms
- Sharing data with doctors, family or other apps
- Charts or history beyond today

## Data the app will store

- The number of glasses drunk each day, and the daily goal
- Medicine names, a time of day, and whether each was ticked today

All of it is made-up test data, for example "Vitamin D" or "Example medicine A". No real names, no real health information.

## Health, privacy or safety risks and how I handle them

- **Someone might think the app gives medical advice.** The app never suggests doses or water amounts, and every page says: "For education only. Not medical advice. In an emergency, call your local emergency number."
- **Someone might rely on it and miss a medicine.** The app shows clearly that it is a learning project and not a replacement for a doctor's or pharmacist's instructions.
- **Someone might enter real health data.** The app tells users to use fake data only, and we test it with made-up medicines only.
- **Bad input:** names have a length limit, and the water goal must be between 1 and 20, so the app cannot break or show nonsense.

## How I will know it works

- My buddy, acting as Mark, can set a water goal, add 2 medicines, log 3 glasses and tick off both medicines in under 2 minutes, without help.
- The Today summary shows the right numbers and the "all done" message.
- All checks pass: lint, typecheck, test and build.
