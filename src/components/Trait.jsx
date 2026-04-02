import { useCallback, useState } from "react"
import Dot from "./Dot"

export default function Trait({name, data}) {
	const [dotCount, setDotCount] = useState(3);
	
	function clickhandler(newDotCount) {
		setDotCount(newDotCount)
		data[name] = newDotCount
	}

	const rows = []
	function createDots() {
		for (let i = 1; i <= 5; i++) {
			rows.push(<Dot filled={dotCount >= i} index={i} key={i} clickCallback={clickhandler}/>)
		}
		return rows
	}

	return (
		<div class="flex">
			<p class="flex-4">{name}</p>
			{createDots()}
		</div>
	)
}