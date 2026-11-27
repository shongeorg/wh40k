import type { LoreArticle } from './types';

const article: LoreArticle = {
  slug: 'ruinous-powers',
  title: 'The Ruinous Powers',
  dek: 'Four hungers stir beneath the skin of the galaxy, and every mortal soul is their potential meat.',
  era: 'M41 / Chaos',
  category: 'Factions',
  readingTime: '15 min read',
  heroIcon: 'khorne.svg',
  sections: [
    {
      heading: 'The Warp and the Hunger Within',
      paragraphs: [
        'The Immaterium has no soil, no horizon and no honest geometry. It is the sum of every thought, fear and appetite that living minds have spilled between the stars. A psyker reaching into it does not travel so much as drown briefly and wake changed. Sailors speak of the Warp as a storm, but storms at least have the decency to pass.',
        'For most citizens, the Warp is a censored concept, yet it touches every aspect of their lives. Astropaths carry messages through it, Navigators peer into it through mutant eyes, and every voidship lost between systems is briefly at its mercy. The same currents that make the Imperium possible deliver its nightmares. A scream on a mining colony is a spark in the immaterium, and sparks attract things that feed.',
        'Those things are daemons, and they are not monsters that live somewhere else. They are emotions given shape and appetite by the churning Warp, sculpted by belief until they claw into realspace through a breach, a ritual or a shattered mind. A Bloodletter is rage with a blade; a Pink Horror is a promise with a laughing mouth. Names and pacts give them purchase, yet the raw material is always sentient turbulence.',
        'The Ruinous Powers cannot be killed or reasoned with in any way resembling negotiation. They are not foreign kings beyond a frontier but dark reflections of creation, the hunger that follows whenever a mind reaches too far or wants too much. An inquisitor may burn a thousand cultists and reckon the debt paid; the Warp remembers their terror and grows fat. The war against Chaos feeds its own enemy.',
      ],
      quote: { text: 'Ask not what waits beyond the veil, for the veil is thin wherever a man dares to want.', attribution: 'Commonplace book of an Adepta Sororitas confessor' },
    },
    {
      heading: 'Khorne and the Arithmetic of Skulls',
      paragraphs: [
        'Khorne is rage made divine, and his kingdom is the red consequence of every war ever fought. The Blood God cares nothing for cunning or the colour of a banner. He cares for blood shed in anger and for skulls stacked before his throne of bone, a mountain no chronicler has counted. His faithful call this honesty. Their enemies call it madness, and are often decapitated before they can argue.',
        'The strict code of Khorne fascinates scholars who have survived contact with his followers. Sorcery is forbidden, for a victory won by trickery is worthless in his sight. Battle must be joined, blades reddened, and retreat is blasphemy. Yet this piety offers no mercy. A warband drunk on divine favour will kill ally and enemy alike once blood confuses the distinction.',
        'His daemons embody that hatred. Bloodletters carry hellblades that bite through ceramite like paper, their skin the colour of old bruises, their voices a chorus of snarls. Bloodthirsters lead the hosts with an intelligence that makes their rage more terrible, not less. Even the warp-spawned hounds understand that there is one acceptable sound in battle: the wet, industrious noise of killing.',
        'Of the Legions that turned from the Emperor, the World Eaters became Khorne\'s most famous sons. Angron, their primarch, was made for war and could never escape it; the Butcher\'s Nails made fury permanent. His legionaries embraced rage as a sacrament, and the millennia scattered them into warbands barely resembling the warriors who marched at the Emperor\'s side. To wear the red is to surrender reason.',
      ],
    },
    {
      heading: 'Tzeentch and the Architecture of Lies',
      paragraphs: [
        'Where Khorne offers the certainty of the axe, Tzeentch offers the torment of possibility. The Changer of Ways is patron of schemers, mutators and astromancers, and of anyone who believes that knowing the future means owning it. His domain is a labyrinth of plots within plots, where the prize in one hand becomes the snare in the other. To serve him is to be certain of nothing except that the game continues.',
        'Tzeentch does not simply predict fate; he edits it, or lets worshippers believe they do so. His gifts mutate flesh and fortune alike, sometimes granting a psyker power to unmake a city and sometimes turning him into an architectural impossibility. The Thousand Sons, whose primarch Magnus reached for forbidden knowledge, learned the price of curiosity. Their sealed libraries are monuments to ambition that could not stop climbing.',
        'His daemons mirror that slippery nature. Pink Horrors giggle as their bodies come apart, splitting into blue counterparts with the same manic glee and malice. Flamers vomit warp-fire that burns memory as readily as skin; Lords of Change unfold wings of eyes and speak riddles whose answers kill. A battle against such creatures is rarely decided by numbers, for the enemy may be fighting a three-century-old grudge.',
        'Tzeentch\'s cults are hardest to uproot, for their members rarely agree on anything, including their own allegiance. A heretic may spend forty years advancing a conspiracy serving a goal he was never told about, then die believing he won. This is not failure; it is the point. Every scheme at cross-purposes drives the engine of change, and the Changer of Ways can wait out empires.',
      ],
    },
    {
      heading: 'Nurgle, or the Generosity of Rot',
      paragraphs: [
        'Nurgle is the most misunderstood of the Ruinous Powers, and that misunderstanding is part of his slow mercy. He is decay, pestilence and the victory of entropy, but he is also a gardener who tends his garden with grotesque affection. His followers call him Grandfather and mean it. Where death is usually sudden, a god who promises that even a rotting body has a place in his bounty can sound like kindness.',
        'His plagues do not merely kill; they transform. Flesh swells, skin turns the colour of old leather, and fatal wounds become blooming colonies of things with no business being alive. The afflicted often feel no pain, only terrible gratitude. Death Guard Space Marines, once the solid sons of Mortarion, march as bloated towers whose armour is fused to diseased flesh. Dead in every meaningful sense, they insist with bubbling cheer that they have never felt better.',
        'His daemons are obscene and oddly companionable. Nurglings roll through filth like happy infants, their faces a parody of innocence. Plaguebearers tally the daemons they have counted in an endless audit, a clerical task that suits a god whose decay is orderly in its own fashion. Great Unclean Ones announce blessings through ruptured lungs. To look on them turns the stomach; to smell them teaches that the nose lies about what constitutes a gift.',
        'Nurgle\'s victory is never sudden. It is the slow acceptance that everything ends, and that the ending grows comfortable if one stops resisting. His cults offer soup to the starving and medicine of a sort to the sick, then ask only that the recipient stop fighting the fever. By the time the Inquisition arrives, half the district sings hymns through swollen throats. The Death Guard\'s banner flies over worlds that greet the plague as a friend.',
      ],
    },
    {
      heading: 'Slaanesh and the Tyranny of Want',
      paragraphs: [
        'Slaanesh was born of a civilisation that made refinement its religion and excess its daily practice, and the Prince of Excess has never forgotten that origin. The Aeldari carved a god out of the Warp and left their dominion in ruins. The Imperium hides its vices behind ritual and rationality, and has spent ten thousand years pretending immunity. Its nobles would be astonished to learn how familiar they are to him.',
        'Slaanesh is not merely the god of pleasure; he is the god of wanting more of anything. Pain and ecstasy are the same note played at different volumes, and his devotees search their whole lives for a sensation that will finally satisfy them. They never do. The hunt is the worship. The Emperor\'s Children chased perfection under Fulgrim until it became a mask worn by something else entirely. Their descendants still polish armour no mirror will honestly report.',
        'Daemonettes move with a grace that makes the eye water, long-limbed and too-jointed, their laughter shattering resolve faster than a blade. Keepers of Secrets offer bargains that seem reasonable until the price is understood: a memory, a child\'s future, the ability to feel shame. Slaaneshi warbands fight with the choreography of dancers, each kill a phrase in an elaborate composition. Survivors report that the worst part was not agony but applause.',
        'The corruption Slaanesh offers is intimate. It begins with an indulgence a person can justify, then another, until the boundary between delight and compulsion dissolves. An officer who enjoyed fine wine samples stranger vintages; a duellist prefers the fight to the victory; a collector acquires experiences as other men acquire relics. By the time anyone notices, the soul has been tuned like an instrument and can play nothing but the god\'s composition.',
      ],
    },
    {
      heading: 'Chaos Undivided and the Long War',
      paragraphs: [
        'Not every worshipper chooses a single patron. Chaos Undivided is the recognition that the four powers are aspects of one corruption, and that a mortal who bargains with all four may outlast one who kneels to a single appetite. Abaddon the Despoiler built his authority on that refusal. Once a son of Horus, he rejected godhood after the Heresy and made himself champion of a war that would outlive any divine patronage.',
        'The Black Crusades are the expression of that ambition. Again and again, Abaddon has dragged renegade marines, cultists and daemonic allies out of the Eye of Terror, hurling them at the Imperium\'s borders with a stubbornness his enemies respect. Each campaign leaves ruins; none has toppled the throne world. The Long War was never one battle but the erosion of a thousand frontiers, each breach promising the next will be deeper.',
        'The Traitor Legions give the war its shape. The Black Legion wears black armour over bodies rebuilt so often that few resemble the men who fell at Terra. The Iron Warriors dig trenches through the bones of worlds and treat siegecraft as worship. The Night Lords prefer terror to conquest. The Word Bearers preach, the Alpha Legion ensure no one can say which side they serve, and the Thousand Sons mutter equations that summon their doom.',
        'What binds them is not loyalty to a god but contempt for the Imperium that made and discarded them. Many remember marching beneath the Emperor\'s banner, believing the galaxy could be made whole. That memory has curdled into the certainty of having been used. When the Great Rift opened, the bitterness found new ground. The Indomitus Crusade could slow the bleeding, not end it: every victory over a host is a victory over a wave, not the sea.',
      ],
      quote: { text: 'I do not serve Chaos. I use it, as a man uses a blade, and I will not thank the blade for cutting.', attribution: 'Abaddon the Despoiler, broadcast to loyalist fleets' },
    },
  ],
};

export default article;
