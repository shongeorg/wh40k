import type { LoreArticle } from './types';

const article: LoreArticle = {
  slug: 'life-in-the-imperium',
  title: 'Life in the Imperium',
  dek: 'Rations, rosaries and revolutionless endurance: what it means to be human in the shadow of the Aquila.',
  era: 'M41 / The Imperium of Man',
  category: 'Culture',
  readingTime: '13 min read',
  heroIcon: 'adeptus-terra.svg',
  sections: [
    {
      heading: 'Beneath the Spire',
      paragraphs: [
        "A hive city is a vertical nation. Its upper spires pierce the smog on pillars of black glass and gold, while its lower levels descend through layers of housing, manufactoria and flooded sump until the very bottom is a world of dripping concrete and borrowed light. From a distance the whole structure seems magnificent. Up close, it smells of hot metal, sweat and yesterday's ration gruel.",
        "A citizen's height in the hive is a statement of worth. Nobles in the spire breathe filtered air and watch clouds below their windows. Clerks and artisans fill the middle stacks, where a window is a luxury and a lift queue a fact of life. In the underhive, families crowd beneath leaking pipes, and daylight is something told in stories.",
        "Work begins before the great furnaces are fully lit. Whole districts wake to the thud of shuttle traffic and the clang of shift bells, pouring along gantries toward the manufactoria floors. There, workers feed components into machines they are not permitted to understand, while overseers shout measurements over the din. Accidents are entered into a log, and the injured are carried to clinics that are rarely large enough.",
        "Above them all sit the Planetary Governor's offices and the local Arbites precincts, connected by vox and by the quiet understanding that both serve the same distant authority. A citizen's life is recorded in chits, census tallies and work rosters. Lose your papers in a crowd and you may become nothing at all: no ration, no wage, no name that any clerk is obliged to recognise.",
      ],
      quote: { text: "The spire is not above the sump. It is built upon it.", attribution: "Underhive maxim" },
    },
    {
      heading: 'The Bread of the Imperium',
      paragraphs: [
        "Away from the hives, agri-worlds stretch in ordered bands of grain, vat-crop and grazing beast. Their skyline is silos, harvester towers and vapour trails of cargo craft rising toward orbit. The Imperium calls them its breadbasket. To stand in one is to see the empire at its most comprehensible: endless labour converted into food for worlds that will never send thanks.",
        "The work is seasonal and merciless. During harvest, whole villages move into the fields before dawn, their hands wrapped in cloth against thorn and machine oil. Youngsters are taught to sort the yield by size and quality, while elders mend the hoppers and recite the old counts. Weather is read like scripture, because a late frost can turn a planet's approved tithe into a year of hunger.",
        "What leaves the agri-world is not merely grain. Preserved protein, algae paste, nutrition loaves and vitamin suspensions are packed into vast bulk carriers bound for hive worlds and fleet rendezvous. Administratum assessors compare the shipment against the planet's assessed grade, often with a precision that would be admirable if it were not so calculating. A shortfall is a number before it is a famine.",
        "Rural folk are no less devout than those in the spires. Field shrines stand beside irrigation channels, their aquilas painted fresh before planting. A family may pray for rain, for a son's safe passage on a tithe ship, or for the strength to endure another censustaker's visit. Their faith is practical, woven into the soil as much as the catechism, and it survives where grander certainties do not.",
      ],
    },
    {
      heading: 'Ash and Scripture on Forge Worlds',
      paragraphs: [
        "A forge world greets the eye with ash. It hangs in the sky, settles on the tongues of statues and streaks the faces of pilgrims who come to marvel at the Titans. The ground vibrates with the rhythm of foundries, and the air tastes of ozone and hot iron. Here the Adeptus Mechanicus rules, and every machine is approached with the reverence that other worlds reserve for saints.",
        "Human labour remains essential despite the endless ranks of servitors. Adepts and apprentices calibrate, clean and carry, their movements governed by ritual as much as by instruction. Before a reactor is opened, tech-priests murmur canticles to the machine spirit; after a failure, they debate whether the fault lay in the component or in the operator's insufficient respect. Both answers can end a career.",
        "Forge worlds pay their tithe in engines, weapon systems, voidship components and armoured regiments of Skitarii. They also guard fragments of old knowledge: standard template constructs recovered from a less superstitious age. A single recovered diagram can elevate an entire enclave; a misunderstood one can poison a district. Progress is therefore treated as an act of archaeology, and discovery as something to be approached with fear.",
        "For ordinary workers, a forge world offers a grim kind of status. They stand closer to the sacred machinery than any hive labourer, and some keep small augmetic improvements after a term of service. Yet a replacement lung or metal hand is never freely given. It is a debt made flesh, a reminder that the body belongs to the foundry that repaired it.",
      ],
    },
    {
      heading: 'The Tithe and the Ledger',
      paragraphs: [
        "The tithe is the principle by which a world justifies its existence. Every planet is assessed by the Administratum and assigned a grade, from the profligate abundance of a high-yield agri-world to the near-starvation output of a penal colony. The Departmento Exacta records what is due; the Departmento Munitorum decides what is needed. Between them, a world's future is expressed in columns of figures.",
        "Payment may take almost any form. A hive world sends munitions, workers and armoured formations; a mining world sends ore and radioactive isotopes sealed in lead; a quiet colony may be required to provide pilgrims, psykers or bodies for a labour levy. Children grow up knowing which ships are tithe ships by the colour of their hull markings, and which districts will be emptied when they arrive.",
        "Failure carries consequences that no local court can soften. A governor who falls behind may be replaced, investigated or dragged away in chains, while the population is left to discover what a punitive expedition means in practice. The Imperium rarely destroys a world for one late shipment, but it remembers the debt. Interest accumulates in the only currency it trusts: fear, and the threat of men with better weapons.",
        "On the street, the tithe is felt as a sequence of small ceremonies. Clerks arrive with clipboards and seals; families produce their ration chits; a finely calculated portion of the household's food or wages is marked for the census. Officials seldom raise their voices. They do not need to. Everyone has heard what happened to the neighbour who argued, and everyone understands that the ledger is always right.",
      ],
    },
    {
      heading: 'Catechism, Classroom and Cudgel',
      paragraphs: [
        "For most children, education begins with the catechism. In crowded halls beneath the shrines, pupils learn the Emperor's deeds, the names of saints and how to bow before an aquila before they are trusted with sums. Lessons are delivered by rote, with a cane ready for the boy who stumbles over a date and the girl who asks why the same battle is always a victory.",
        "The Schola Progenium offers a harsher path to the fortunate or the orphaned. Children of Imperial servants deemed suitable are taken young, scrubbed of local habit and drilled in discipline, arms, administration and faith. Some emerge as commissars, others as sisters, officers or functionaries. All carry the smell of polished boots and disinfectant, and the certainty that they were selected because someone important noticed them.",
        "For the rest, schooling ends when a trade begins. A child may be apprenticed to a cogitator repair shop, a ration kitchen or a cargo office, learning just enough literacy to read a work order and just enough arithmetic to avoid being cheated. Ambition is encouraged in the abstract and discouraged in particular. The system needs competent workers; it has less use for those who ask what they are building.",
        "Justice completes the lesson. Local enforcers handle petty disorder, but the Adeptus Arbites answer to the Lex Imperialis, and their verdicts are swift. Flogging, imprisonment, penal exile and execution are ordinary sentences; the inconvenient may be rendered into servitors, bodies preserved while wills are surgically discouraged. The law teaches that order is kindness, provided it is applied to somebody else.",
      ],
    },
    {
      heading: 'A Day Beneath the Aquila',
      paragraphs: [
        "For Malla, a second-shift assembler on a hive world, the day begins with a vox-chime and a tin cup of chicory water. She washes in a basin shared by four families, pins her aquila to her coat and joins the stream toward the lift shafts. At a shrine she buys a candle for her mother, who died in a boiler fire three years ago.",
        "At the bench, she fits seals into casing for twelve hours, pausing only when the overseer allows a ration break. The woman beside her has a cough that sounds like tearing cloth; nobody reports it, because a reported sickness means a lost place. When a machine jams, an enginseer mutters over its spirit while the shift foreman calculates how much output has been lost. Malla works faster, as everyone does.",
        "On the way home, rumour runs through the crowd like sparks through dry straw: a neighbour's son has shown the gift, muttering tomorrow's prices before tomorrow arrives. By evening, an Inquisitorial agent and two Arbites are at the door. The family is taken quietly, neighbours watching through cracks in their own doors. Malla looks away, afraid that noticing too much might be recorded somewhere.",
        "In her room, she eats the evening ration with her candle burning before a small brass Emperor. There is no real rest in the Imperium, only the interval between demands. Still, she has a friend who laughs, a bed that is hers alone, and the chance of a transfer to a higher stack if her output stays good. Such hopes are not freedom. They are enough to make another morning bearable.",
      ],
      quote: { text: "We do not pray because we are happy. We pray because the dark is listening.", attribution: "Hab-block saying" },
    },
  ],
};

export default article;
