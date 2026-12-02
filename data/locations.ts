import { Location } from "@/types/tracker";

export const locations: Location[] = [
    {
        id: "sunblight",
        name: "Sunblight",

        x: 0,
        y: 0,

        description: "?",

        attackStartHour: 0,
        attackDurationHour: 0,

        deathsPerHalfHour: 0,
        damagePerHalfHour: 0
    },

    {
        id: "dougans-hole",
        name: "Dougan's Hole",

        x: 0,
        y: 0,

        description: 
            `The dragon destroys every structure in town, including the docks, in 30 minutes. 
            It leaves the Twenty Stones of Thruun untouched. (It was always Xardorok’s intention 
            to study this ancient site to see what power could be drawn from it.)
            \n
            Twenty-five people (half of the population) are killed. The survivors, including Speaker 
            Durmoot, flee to Bryn Shander with their most cherished possessions and some of their livestock.`,

        attackStartHour: 2,
        attackDurationHour: 0.5,

        deathsPerHalfHour: 25,
        damagePerHalfHour: 0
    },

    {
        id: "good-mead",
        name: "Good Mead",

        x: 0,
        y: 0,

        description: 
            `The dragon spares the Mead Hall, but it destroys every other structure in town 
            in 1 hour. 
            \n
            Twenty-five people (one-quarter of the population) are killed. The survivors flee 
            into the woods before veering toward the Eastway and following the road to Bryn 
            Shander, taking most of their livestock with them.`,

        attackStartHour: 0.5,
        attackDurationHour: 1,

        deathsPerHalfHour: 12.5,
        damagePerHalfHour: 0
    },

    {
        id: "easthaven",
        name: "Easthaven",

        x: 0,
        y: 0,

        description: 
            `Here, the dragon faces its first real challenge. Although it catches the town by
            surprise, the militia reacts quickly and succeeds in wounding the creature.
            \n
            The dragon uses its radiant breath weapon to strafe the town from the air, never landing.
            It starts at the east end and slowly works its way westward, clearing streets and obliterating
            homes. It takes 8 hours, but the dragon destroys half the town’s structures, including most of
            its docks. The White Lady Inn partially collapses when the dragon flies through it, and the Wet
            Trout is razed. The Town Hall and the Easthaven ferry are spared.
            \n
            Two hundred fifty people (one-third of the population), including most of the town’s militia, are killed. 
            Captain Arlaggath is slain by two invisible duergar who have been waiting impatiently for the 
            dragon to strike. The five hundred survivors flee on foot to Bryn Shander, taking their most 
            cherished possessions and livestock with them.
            \n
            If he’s alive and present when the dragon attacks, Speaker Waylen is killed when six duergar 
            storm the Town Hall and confiscate any chardalyn they find there.`,

        attackStartHour: 1.5,
        attackDurationHour: 8,

        deathsPerHalfHour: 15.625,
        damagePerHalfHour: 0.625
    },

    {
        id: "caer-dineval",
        name: "Caer Dineval",

        x: 0,
        y: 0,

        description: 
            `The dragon lands between the castle and the rest of the town. It then moves through 
            town, leveling one structure after another. All buildings aside from the castle, including 
            the Uphill Climb and Dinev’s Rest, are destroyed in 1 hour. The castle and its inhabitants 
            are spared, for it was Xardorok’s intention to trap the Knights of the Black Sword in their 
            self-made prison (not unlike the fate of their dark master, Levistus).
            \n
            If he’s still alive and confined to his castle, Speaker Siever survives. Everyone living 
            outside the castle is killed (100 people), either by the dragon or by the six duergar 
            lurking in Dinev’s Rest. When the dragon attacks, the duergar emerge from the dilapidated 
            inn, enlarge themselves to ogre size, and join the battle.`,

        attackStartHour: 1,
        attackDurationHour: 1,

        deathsPerHalfHour: 50,
        damagePerHalfHour: 0
    },

    {
        id: "caer-konig",
        name: "Caer Konig",

        x: 0,
        y: 0,

        description:
            `The dragon destroys every structure in town in 1½ hours. Speaker Trovus, the town’s 
            dragonborn defender, is passed out drunk in a snowbank throughout the entire ordeal and 
            wakes to find his settlement wiped out.
            \n
            Fifty people (one-third of the population) are killed, a few at the hands of an invisible 
            duergar lurking about town. Among the dead are the Shorard sisters, whose inn collapses 
            on top of them, and Atenas Swift, who dies helping several citizens escape on dogsleds. 
            Speaker Trovus survives but never conquers his guilt; he does, however, give up the bottle. 
            Jarthra Farzassh survives and leads most of the town’s evacuees to the ruins of Caer-Dineval, 
            only to be denied entry into the castle. Before they can leave Caer-Dineval, Jarthra and several 
            others are murdered by the duergar lurking in town (see “Caer-Dineval”). Only fifty refugees 
            from Caer-Konig make it all the way to Bryn Shander.`,

        attackStartHour: 1,
        attackDurationHour: 1.5,

        deathsPerHalfHour: 50/3,
        damagePerHalfHour: 0
    },

    {
        id: "termalaine",
        name: "Termalaine",

        x: 0,
        y: 0,

        description: 
            `Termalaine’s residents take refuge in the nearby mines while the militia defends the town.
            \n
            The dragon takes 6 hours to destroy the town, leaving no building unharmed. The Eastside 
            is only partially damaged and remains open for business after the dragon’s attack. The Blue 
            Clam is destroyed, as are most of Termalaine’s docks and boats.
            \n
            The town militia is wiped out, and twenty of the town’s residents perish in their homes. 
            Another thirty residents are killed in a mine collapse triggered by duergar saboteurs. Half 
            of the remaining five hundred people flee to Targos and continue to Bryn Shander, while the 
            rest (including Speaker Masthew) remain holed up in the mines.`,

        attackStartHour: 2,
        attackDurationHour: 6,

        deathsPerHalfHour: 100/12,
        damagePerHalfHour: 5/12
    },

    {
        id: "lonelywood",
        name: "Lonelywood",

        x: 0,
        y: 0,

        description: 
            `Local fishers witness the dragon’s attack on Termalaine and rush home to 
            alert their families and neighbors.
            \n
            When the dragon reaches Lonelywood, the town is empty, its residents having 
            retreated to the woods or sailed to Targos. The dragon takes 2 hours to lay 
            waste to the empty town, leveling every building and destroying every dock.`,

        attackStartHour: 0.5,
        attackDurationHour: 2,

        deathsPerHalfHour: 0,
        damagePerHalfHour: 0
    },

    {
        id: "bremen",
        name: "Bremen",

        x: 0,
        y: 0,

        description: 
            `As the dragon flies over Maer Dualdon, it spots many of Bremen’s residents 
            crossing the lake in boats and sinks them. When it reaches the town, the dragon 
            takes 2 hours to lay waste to the docks and flatten every building.
            \n
            One hundred people (two-thirds of the population) are killed, either in boats or in the 
            town proper, including Speaker Shalescar, Cora Mulphoon, and the entire militia. The 
            remaining fifty residents flee to Bryn Shander, leaving everything behind.`,

        attackStartHour: 1.5,
        attackDurationHour: 2,

        deathsPerHalfHour: 25,
        damagePerHalfHour: 5/4
    },

    {
        id: "targos",
        name: "Targos",

        x: 0,
        y: 0,

        description: 
            `Speaker Maxildanarr’s network of spies throughout Ten-Towns alerted him to 
            the dragon shortly after its attacks began, allowing Targos time to prepare. 
            The local militia swells with furious residents eager to defend their town, and 
            siege weapons are brought to bear. Unfortunately, many of the town’s prepared 
            defenses are undermined by duergar saboteurs.
            \n
            It takes the dragon 8 hours to reduce Targos to a smoldering ruin. The dragon 
            ignores the town’s walls for the most part and focuses on the buildings, leveling 
            one after another.
            \n
            Five hundred people (half the population) are killed by the dragon or by duergar 
            moving invisibly through town and indiscriminately murdering people. The survivors 
            flee to Bryn Shander, taking their most prized possessions and livestock with them.
            \n
            The militia makes its final stand outside the Luskan Arms, by which time Speaker 
            Maxildanarr has fled to a Zhentarim safe house in Bryn Shander. Skath, his faithful 
            tiefling militia captain, is one of many sacrificial pawns left behind to cover his escape.`,

        attackStartHour: 0.5,
        attackDurationHour: 8,

        deathsPerHalfHour: 31.25,
        damagePerHalfHour: 0.9375
    },

    {
        id: "bryn-shander1",
        name: "Bryn Shander",

        x: 0,
        y: 0,

        description: 
            `By the time the dragon shows up, Bryn Shander is bursting at the seams with refugees 
            from other settlements. This is where Ten-Towns makes its final stand. Although the 
            outer walls offer no defense against the flying dragon, people can hide in the town’s 
            root cellars.
            \n
            The dragon strafes the town for 6 hours, remaining airborne the whole time and eliminating 
            anyone who tries to get away. It then lands inside the walls and spends another 6 hours 
            going from one smoldering ruin to the next, hunting down survivors. After 12 hours of attacks 
            on Bryn Shander, the dragon returns to Xardorok’s fortress for repairs. (If Xardorok is dead, 
            no repairs are forthcoming, and the dragon remains at the duergar fortress.)
            \n
            The Northlook is damaged but not destroyed. Both Blackiron Blades and the House of the Morninglord 
            are lost, along with almost every other establishment.
            \n
            While the dragon does its work, duergar prowl through town, murdering leaders, spellcasters, 
            and other key figures.
            \n
            Bryn Shander’s population balloons from 1,200 to 2,700 when the refugees from other settlements 
            are accounted for. The dragon and the duergar claim 200 lives each hour, leaving the devastated 
            town with a population of 300 when all is said and done. Roughly half of these survivors are Bryn 
            Shander natives; the rest are refugees from other settlements.
            \n
            Scramsax, the proprietor of the Northlook, falls to the dragon. Mishann, the priest of Amaunator, 
            administers healing as best she can and survives without injury. Sheriff Markham Southwell personally 
            thwarts a duergar assassination attempt against Speaker Duvessa Shane; both leaders are scarred but survive.
            \n
            Speaker Durmoot of Dougan’s Hole is killed by duergar, but Speaker Maxildanarr of Targos survives.`,

        attackStartHour: 0.5,
        attackDurationHour: 6,

        deathsPerHalfHour: 100,
        damagePerHalfHour: 10/12
    },

    {
        id: "bryn-shander2",
        name: "Bryn Shander",

        x: 0,
        y: 0,

        description:
            `By the time the dragon shows up, Bryn Shander is bursting at the seams with refugees 
            from other settlements. This is where Ten-Towns makes its final stand. Although the 
            outer walls offer no defense against the flying dragon, people can hide in the town’s 
            root cellars.
            \n
            The dragon strafes the town for 6 hours, remaining airborne the whole time and eliminating 
            anyone who tries to get away. It then lands inside the walls and spends another 6 hours 
            going from one smoldering ruin to the next, hunting down survivors. After 12 hours of attacks 
            on Bryn Shander, the dragon returns to Xardorok’s fortress for repairs. (If Xardorok is dead, 
            no repairs are forthcoming, and the dragon remains at the duergar fortress.)
            \n
            The Northlook is damaged but not destroyed. Both Blackiron Blades and the House of the Morninglord 
            are lost, along with almost every other establishment.
            \n
            While the dragon does its work, duergar prowl through town, murdering leaders, spellcasters, 
            and other key figures.
            \n
            Bryn Shander’s population balloons from 1,200 to 2,700 when the refugees from other settlements 
            are accounted for. The dragon and the duergar claim 200 lives each hour, leaving the devastated 
            town with a population of 300 when all is said and done. Roughly half of these survivors are Bryn 
            Shander natives; the rest are refugees from other settlements.
            \n
            Scramsax, the proprietor of the Northlook, falls to the dragon. Mishann, the priest of Amaunator, 
            administers healing as best she can and survives without injury. Sheriff Markham Southwell personally 
            thwarts a duergar assassination attempt against Speaker Duvessa Shane; both leaders are scarred but survive.
            \n
            Speaker Durmoot of Dougan’s Hole is killed by duergar, but Speaker Maxildanarr of Targos survives.`,

        attackStartHour: 0,
        attackDurationHour: 6,

        deathsPerHalfHour: 100,
        damagePerHalfHour: 2.5
    },
]