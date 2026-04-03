
export default function CharacterSelect({charSelectCallback}) {
	
	const Characters = []
	function CharacterCard(characterData) {
		for (let i = 0; i < localStorage.length; i++) {
			var charData = JSON.parse(localStorage.getItem(i))
			
			Characters.push(
			<button key={i} onClick={() => charSelectCallback(i)} className="flex-none p-2 bg-slate-700 rounded-md border-slate-900 cursor-pointer">
				<div>
					<h3>{charData.name}</h3>
					<p><i>{charData.path}</i></p>
				</div>
			</button>
		)}
		return Characters
	}

	return (
		<div className="border-2 border-slate-900 rounded-sm px-1">
			Select character:
			<div className="flex divide-x-2 border-slate-900">
				{CharacterCard()}
			</div>
		</div>
	)
}