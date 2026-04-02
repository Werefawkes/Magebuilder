
export default function CharacterSelect({charSelectCallback}) {
	
	const Characters = []
	function CharacterCard(characterData) {
		for (let i = 0; i < localStorage.length; i++) {
			var charData = localStorage.getItem(localStorage.key(i))

			Characters.push(
			<button key={i} onClick={() => charSelectCallback(i)} className="cursor-pointer">
				<div className="flex-none">
					<h3>Name</h3>
					<p>Path</p>
				</div>
			</button>
		)}
		return Characters
	}

	return (
		<div className="border-2 border-slate-900 rounded-sm px-1">
			Select character:
			<div className="flex divide-x-2">
				{CharacterCard()}
			</div>
		</div>
	)
}