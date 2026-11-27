export interface LoreQuote {
	text: string;
	attribution?: string;
}

export interface LoreSection {
	heading: string;
	paragraphs: string[];
	quote?: LoreQuote;
	list?: string[];
}

export interface LoreArticle {
	slug: string;
	title: string;
	dek: string;
	era: string;
	category: 'History' | 'Factions' | 'Characters' | 'Culture';
	readingTime: string;
	heroIcon: string;
	sections: LoreSection[];
}
