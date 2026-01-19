import Leagues from '../components/Leagues';

export default function LeaguesPlacements() {
  const leagueLinks = [
    {
      name: 'United Premier Soccer League',
      imageSrc: '/images/leagues-placements/upsl.webp',
      href: 'https://premier.upsl.com/'
    },
    {
      name: 'UPSL Academy',
      imageSrc: '/images/leagues-placements/upsl-Academy.webp',
      href: 'https://academy.upsl.com/'
    },
    {
      name: 'MLS GO',
      imageSrc: '/images/leagues-placements/mls-go.png',
      href: 'https://www.mlssoccer.com/mlsgo/'
    },
    {
      name: 'Arizona Advanced Leagues',
      imageSrc: '/images/leagues-placements/arizona-advanced-leagues.webp',
      href: 'https://www.azsoccerassociation.org/arizona-advanced-leagues/'
    },
    {
      name: 'Arizona Open League',
      imageSrc: '/images/leagues-placements/arizona-advanced-leagues.webp',
      href: 'https://www.azsoccerassociation.org/open-league/'
    },
    {
      name: 'National League',
      imageSrc: '/images/leagues-placements/national-league.webp',
      href: 'https://www.thenationalleague.com/club/'
    },
    {
      name: 'National League / Desert Conference',
      imageSrc: '/images/leagues-placements/national-league.webp',
      href: 'https://www.thenationalleague.com/nl-team/'
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 drop-shadow-md">
            Leagues & Placements
          </h1>
          <p className="text-lg text-gray-600">
            Learn about the leagues we compete in and register for player placements.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {leagueLinks.map((league) => (
            <a
              key={`${league.name}-${league.href}`}
              href={league.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-sm transition-shadow"
            >
              <div className="h-20 flex items-center justify-center mb-4">
                <img
                  src={league.imageSrc}
                  alt={league.name}
                  className="max-h-20 w-auto object-contain"
                />
              </div>
              <div className="text-center text-sm font-semibold text-gray-900 group-hover:text-black">
                {league.name}
              </div>
            </a>
          ))}
        </div>
      </div>

    </div>
  );
}
