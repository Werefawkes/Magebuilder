import { useState } from "react"
import Dot from "./Dot"

export default function Trait({name, data, callback}) {

	var dotCount = data[name]
	
	function clickhandler(newDotCount) {
		callback(name, newDotCount)
	}

	const rows = []
	function createDots() {
		for (let i = 1; i <= 5; i++) {
			rows.push(<Dot filled={dotCount >= i} index={i} key={i} clickCallback={clickhandler}/>)
		}
		return rows
	}

	return (
		<div className="flex">
			<p className="flex-4">{name}</p>
			{createDots()}
		</div>
	)
}