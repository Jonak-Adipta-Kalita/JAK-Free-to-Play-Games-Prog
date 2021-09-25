const dex = document.getElementById('dex');
const cache = {};

const fetchGame = async () => {
    const url = `https://free-to-play-games-database.p.rapidapi.com/api/games`;
	const res = await fetch(url, {
		"method": "GET",
		"headers": {
			"x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
			"x-rapidapi-key": "d3474315fcmshe6f03eb826f16bcp181f82jsn7d262d2601be"
		}
	});
	const data = await res.json();
	const games = data.map((result, index) => ({
		...result,
		main_id: index + 1,
	}));
	displayGame(games);
};

const displayGame = (games) => {
    const gamesHTMLString = games
        .map(
            (game) => `
        <li class="card" onclick="selectGame(${game.id}, ${game.main_id})">
            <img class="card-image" src="${game.thumbnail}"/>
            <h2 class="card-title">${game.main_id}. ${game.title}</h2>
        </li>
    `
        )
        .join('');
    dex.innerHTML = gamesHTMLString;
};

const selectGame = async (id, main_id) => {
	if(!cache[id]){
		const url = `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
		const res = await fetch(url, {
			"method": "GET",
			"headers": {
				"x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com",
				"x-rapidapi-key": "d3474315fcmshe6f03eb826f16bcp181f82jsn7d262d2601be"
			}
		});
		const gamee = await res.json();
		cache[id] = gamee;
		displayPopup(gamee, main_id);
	}
	displayPopup(cache[id], main_id);
};

const displayPopup = (gamee, main_id_) => {
	const htmlString = `
		<div class="popup">
			<button id="closeBtn" onclick="closePopup()">Close</button>
			<div class="card">
				<img class="card-image" src="${gamee.thumbnail}"/>
				<h2 class="card-title">${main_id_}. ${gamee.title}</h2>
				<p>
					<small>Genre: </small>${gamee.genre} | 
					<small>Platform: </small>${gamee.platform} | 
					<small>Release Date: </small>${gamee.release_date}
				</p>
				<p>
					<small>Developer: </small>${gamee.developer} | 
					<small>Publisher: </small>${gamee.publisher}
				</p>
				<p>
					<small>Short Description: </small>${gamee.short_description}
				</p>
			</div>
		</div>
	`;
	dex.innerHTML = htmlString + dex.innerHTML;
};

const closePopup = () => {
	const popup = document.querySelector('.popup');
	popup.parentElement.removeChild(popup);
};

fetchGame();
