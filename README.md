# Destruction's Light Tracker

Be sure to read this before use the tracker. This resource is made for use with the Dungeons & Dragons 5e adventure Icewind Dale: Rime of the Frostmaiden, and is intended for DMs only. If you are a player, please do not use this project and maybe recommend it to your DM, they'll know what it does.

This project was created using Next.js and deployed with Vercel.

## Where to find the app

The tracker is currently deployed on Vercel at [this link](https://destructions-light-tracker.vercel.app/). If the deployment does not work, keep reading to see how you can get it running on your local device.

First, you'll need to clone this repository onto your device. Open the command line on your device and navigate to the file where you would like to store the app. Then, type the following command:

```bash
git clone https://github.com/HunterScholz/destructions-light-tracker.git
```

You now have a copy of all of this code on your device! I recommend not tampering with the code unless you know what it does. From there, go into the folder.

```bash
cd destructions-light-tracker
```

Then, run the following command each time you want to use the app.

```bash
npm run dev
```

To actually see the app, open [http://localhost:3000](http://localhost:3000) with your browser and start using it! Your changes and progress will be changed so long as you use the same device.

## How to Use

The interactive map marks each town and Sunblight, displaying useful information, when the dragon arrives and leaves, and what happens to it during Chapter 4: Destruction's Light. Clicking on the dragon also displays its current Hit Points. Deaths, damage to the dragon, and where the dragon is, are all automatically tracked by this app. All you as the DM need to worry about is when the dragon leaves a town early when the players intervene, and how much damage the players deal to it.

Once the dragon lifts off to begin its attack, enter the current in-game time under the Starting Time setting. From there, increment a half hour each time a half hour passes in game. You may also move the slider to adjust the time. The tracker below the map displays the current in-game time, the number of Ten-Towners that have died, and the number of hours that have passed since the dragon left Sunblight.

### Showdown!

When the characters catch up to the dragon, scroll down to the location's panel in the Tracker Settings. Add Additional Damage to the appropriate field when the characters damage the dragon, damage from the town's militia is automatically tracked. Remember that the dragon flees to the next location once it takes 30 damage!

If the dragon must flee early, look at how many hours have passed. Click the up and down arrows under the Departure Time field to enter that number for the current location (Note that this number cannot go above the time written in the book or the time when the dragon arrives at the location). Once you've entered this number, arrival and departure times of future locations will be adjusted.

Continue this until the dragon dies or returns to Sunblight, and check how many people have perished to the vile schemes of Xardorok Sunblight.

## Unimplemented Features & Issues

Below are some features that I have not implemented and currently don't plan to.

- Party Location Tracking
- Light / Dark Mode accessibility
- The dragon does not regain hit points if it reaches Sunblight early. If the character's didn't manage to take down the dragon, I'm sure you've got bigger problems to deal with.
- Deaths are tracked in total and not specified to each town. This app assumes that what is described in the book is exactly what happens to each town, and any changes will be tracked by the DM.

If you find any bugs, please create an issue or contact me and I will look into it.
