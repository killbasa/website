import { prerender } from '$app/server';

type PerformerItem = {
	name: string;
	url: string;
};

export type EventItem = {
	name: string;
	description: string;
	date: string;
	location: string;
	image: string;
	role: {
		title: string;
	};
	links: {
		label: string;
		url: string;
	}[];
	performers?: PerformerItem[];
};

const Performer = {
	// VTuber
	Triggerphish: { name: 'TRiGGERPHiSH', url: 'https://x.com/TRiGGERPH1SH' },
	Ekkomori: { name: 'Ekkomori', url: 'https://x.com/ekkomorii' },
	Nyaru: { name: 'Nyaruchuuu', url: 'https://x.com/nyaruchuuu' },
	RakiKazuki: { name: 'Raki Kazuki', url: 'https://x.com/RakiKazuki' },
	ChikafujiLisa: { name: 'Chikafuji Lisa', url: 'https://chikafujilisa.com/' },
	TomoeCarmine: { name: 'Tomoe Carmine', url: 'https://x.com/TomoeCarmine' },
	Zephyrianna: { name: 'Zephyrianna', url: 'https://zephyrianna.carrd.co/' },
	Pengy: { name: 'Pengy', url: 'https://pengy-time.carrd.co/' },
	Lazuli: { name: 'Lazuli', url: 'https://x.com/l4zufish' },
	NanaAsteria: { name: 'Nana Asteria', url: 'https://x.com/NanaAsteria' },
	NeneAmano: { name: 'Nene Amano', url: 'https://x.com/NeneAmanoVTuber' },
	Hyunicat: { name: 'Hyunicat', url: 'https://hyuniart.carrd.co/' },

	// Idol
	Yurapico: { name: 'Yurapico', url: 'https://x.com/yura_burstgirl' },
	Revolie: { name: 'Rêvolie', url: 'https://linktr.ee/revolie.official' },
	Rosebyte: { name: 'RØSEBYTE', url: 'https://x.com/_rosebyte' },
} satisfies Record<string, PerformerItem>;

export const getEvents = prerender(() => {
	const events: EventItem[] = [
		{
			name: 'Into the Hyuniverse',
			description: "Hyuni's Birthday & 5th anniversary live.",
			date: 'January 2nd, 2027',
			location: 'New York City, NY, USA',
			image:
				'https://imagedelivery.net/R3CuIrz6zPUOHovUJa7jXw/b331008f-afc7-4011-e812-e58b9b36a200/event',
			role: {
				title: 'AV Manager',
			},
			links: [
				{
					label: 'Announcement',
					url: 'https://x.com/wsfrontieres/status/2111276077624471724',
				},
			],
			performers: [
				Performer.Hyunicat, //
			],
		},
		{
			name: 'URL//IRL',
			description:
				'A hybrid VTuber and IRL idol event during <a class="anchor" target="_blank" href="https://moshiexpo.com/">MO\'shi Expo</a>.',
			date: 'September 11th, 2026',
			location: 'St. Louis, MO, USA',
			image:
				'https://imagedelivery.net/R3CuIrz6zPUOHovUJa7jXw/78446b3a-4f35-4eb6-60ad-9ef4defe9200/event',
			role: {
				title: 'Talent Liaison & Broadcast Manager',
			},
			links: [
				{
					label: 'Announcement',
					url: 'https://x.com/wsfrontieres/status/2094955751433494902',
				},
			],
			performers: [
				Performer.Triggerphish,
				Performer.Lazuli,
				Performer.NanaAsteria,
				Performer.NeneAmano,
				Performer.Yurapico,
				Performer.Revolie,
				Performer.Rosebyte,
			],
		},
		{
			name: 'Pengy Party',
			description:
				'Birthday party celebration for Pengy featuring many kaigai idol and VTuber performances.',
			date: 'June 20th, 2026',
			location: 'Miami, FL, USA',
			image:
				'https://imagedelivery.net/R3CuIrz6zPUOHovUJa7jXw/69ec90b1-a812-4dde-aa23-0af0b8a10500/event',
			role: {
				title: 'AV Manager',
			},
			links: [
				{
					label: 'Announcement',
					url: 'https://x.com/wsfrontieres/status/2032612405784514643',
				},
			],
			performers: [
				Performer.Pengy, //
			],
		},
		{
			name: 'Lost Signal',
			description:
				'Live VTuber rock concert in Toronto, Canada during <a class="anchor" target="_blank" href="https://oshiuplink.com/">OshiUplink</a>.',
			date: 'May 1st, 2026',
			location: 'Toronto, ON, Canada',
			image:
				'https://imagedelivery.net/R3CuIrz6zPUOHovUJa7jXw/8bfa4c39-6559-4a18-4510-49ce01c75a00/event',
			role: {
				title: 'Director',
			},
			links: [
				{
					label: 'Announcement',
					url: 'https://x.com/wsfrontieres/status/2036110731821588667',
				},
			],
			performers: [
				Performer.RakiKazuki,
				Performer.ChikafujiLisa,
				Performer.TomoeCarmine,
				Performer.Zephyrianna,
			],
		},
		{
			name: 'Virtual Express',
			description:
				'VTuber section at <a class="anchor" target="_blank" href="https://holidaymatsuri.com">Holiday Matsuri</a>.',
			date: 'December 19th-21st, 2025',
			location: 'Orlando, FL, USA',
			image:
				'https://imagedelivery.net/R3CuIrz6zPUOHovUJa7jXw/90cd55ae-b836-431e-33a7-43d8a95b0900/event',
			role: {
				title: 'AV Contractor',
			},
			links: [
				{
					label: 'Announcement',
					url: 'https://x.com/VT_Express/status/1962554898764951680',
				},
			],
		},
		{
			name: 'OffKai Fest: Twilight Reverie',
			description:
				'One-night jazz lounge themed VTuber event during <a class="anchor" target="_blank" href="https://www.twitchcon.com">TwitchCon</a>.',
			date: 'October 18th, 2025',
			location: 'San Diego, CA, USA',
			image:
				'https://imagedelivery.net/R3CuIrz6zPUOHovUJa7jXw/ea343f8c-5712-42fa-d5ae-d8dd3ec29f00/event',
			role: {
				title: 'Telepresence Operator',
			},
			links: [
				{
					label: 'Announcement',
					url: 'https://x.com/OffKaiExpo/status/1957473102671048905',
				},
				{
					label: 'Recap Video',
					url: 'https://www.youtube.com/watch?v=OIjxveblyVE',
				},
			],
		},
		{
			name: 'Wallcon 2025',
			description:
				'Live outdoor VTuber performance in Birmingham, UK during <a class="anchor" target="_blank" href="https://www.vexpo.uk">VeXpo</a>.',
			date: 'September 4th, 2025',
			location: 'Birmingham, UK',
			image:
				'https://imagedelivery.net/R3CuIrz6zPUOHovUJa7jXw/f4125651-f08e-4691-b1ec-cee130d59300/event',
			role: {
				title: 'Producer & AV Manager',
			},
			links: [
				{
					label: 'Announcement',
					url: 'https://x.com/wsfrontieres/status/1961142819210351004',
				},
			],
			performers: [
				Performer.Triggerphish,
				Performer.Ekkomori,
				Performer.Nyaru,
				Performer.RakiKazuki,
			],
		},
	];

	return events;
});
